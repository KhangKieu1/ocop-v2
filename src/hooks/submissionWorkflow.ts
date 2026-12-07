import { randomInt } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import {
  APIError,
  type CollectionAfterChangeHook,
  type CollectionBeforeValidateHook,
} from 'payload';
import { textToLexical } from '../lib/lexicalText';
import { createAuditLogEntry } from './writeAudit';

const TRACKING_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function generateTrackingCodeString(now = new Date()): string {
  const yyyy = now.getFullYear().toString();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    const idx = randomInt(0, TRACKING_ALPHABET.length);
    suffix += TRACKING_ALPHABET[idx];
  }
  return `OCOP-${yyyy}${mm}${dd}-${suffix}`;
}

export function calculatePurgeDate(retentionMonths: number, fromDate = new Date()): string {
  const clamped = Math.min(6, Math.max(3, Math.round(retentionMonths || 6)));
  const target = new Date(fromDate.getTime());
  target.setMonth(target.getMonth() + clamped);
  return target.toISOString();
}

export const submissionBeforeValidate: CollectionBeforeValidateHook = async ({
  data,
  originalDoc,
  operation,
  req,
}) => {
  if (!data) return data;

  // 1. Auto-generate unique trackingCode on create (retry up to 5 times)
  if (operation === 'create' && !data.trackingCode) {
    let generated = '';
    for (let attempt = 1; attempt <= 5; attempt += 1) {
      const candidate = generateTrackingCodeString();
      const existing = await req.payload.find({
        collection: 'submissions',
        where: {
          trackingCode: { equals: candidate },
        },
        limit: 1,
        depth: 0,
        req,
        overrideAccess: true,
      });
      if (existing.totalDocs === 0) {
        generated = candidate;
        break;
      }
    }
    if (!generated) {
      throw new APIError(
        'Không thể khởi tạo mã tra cứu duy nhất sau 5 lần thử. Vui lòng thử lại.',
        500,
        undefined,
        true,
      );
    }
    data.trackingCode = generated;
  }

  // 2. Validate targetCollection for ARTICLE / OCOP_PROFILE
  const subType = data.type ?? originalDoc?.type;
  const targetCollection = data.targetCollection ?? originalDoc?.targetCollection;
  if (
    (subType === 'ARTICLE' || subType === 'OCOP_PROFILE') &&
    data.status === 'APPROVED' &&
    !targetCollection
  ) {
    throw new APIError(
      'Bắt buộc phải chọn Phân hệ đích (Target Collection) khi duyệt bài gửi hoặc hồ sơ OCOP.',
      400,
      undefined,
      true,
    );
  }

  // 3. Handle REJECTED status -> require rejectionCategory and set purgeAt (3-6 months)
  const nextStatus = data.status ?? originalDoc?.status;
  const prevStatus = originalDoc?.status;

  if (nextStatus === 'REJECTED') {
    const category = data.rejectionCategory ?? originalDoc?.rejectionCategory;
    if (!category) {
      throw new APIError(
        'Vui lòng chọn Lý do từ chối (Rejection Category) khi từ chối bài gửi.',
        400,
        undefined,
        true,
      );
    }

    const rawMonths = Number(data.retentionMonths ?? originalDoc?.retentionMonths ?? 6);
    const retentionMonths = Math.min(6, Math.max(3, Number.isNaN(rawMonths) ? 6 : rawMonths));
    data.retentionMonths = retentionMonths;

    if (prevStatus !== 'REJECTED' || !originalDoc?.purgeAt || data.retentionMonths !== originalDoc?.retentionMonths) {
      data.purgeAt = calculatePurgeDate(retentionMonths);
      data.reviewedAt = new Date().toISOString();
      if (req.user?.id) {
        data.reviewedBy = req.user.id;
      }
    }
  } else if (prevStatus === 'REJECTED' && nextStatus === 'IN_REVIEW') {
    // Restore from rejected before purgeAt
    data.purgeAt = null;
  }

  return data;
};

export const submissionAfterChangeWorkflow: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
}) => {
  if (req.context?.skipWorkflowHook) {
    return doc;
  }

  const nextStatus = doc.status;
  const prevStatus = previousDoc?.status;

  // Audit REJECT transition (without logging personal data)
  if (nextStatus === 'REJECTED' && prevStatus !== 'REJECTED') {
    await createAuditLogEntry({
      req,
      action: 'REJECT',
      collection: 'submissions',
      docId: doc.id,
      summary: `Từ chối bài gửi ${doc.trackingCode} (Lý do: ${doc.rejectionCategory})`,
    });
    return doc;
  }

  // Handle APPROVED transition -> create draft in target collection inside current transaction
  if (nextStatus === 'APPROVED' && prevStatus !== 'APPROVED' && !doc.convertedTo) {
    const nowIso = new Date().toISOString();

    // ADVERTISEMENT and FEEDBACK are not converted into content collections
    if (doc.type === 'ADVERTISEMENT' || doc.type === 'FEEDBACK') {
      const updated = await req.payload.update({
        collection: 'submissions',
        id: doc.id,
        data: {
          reviewedBy: req.user?.id,
          reviewedAt: nowIso,
        },
        req,
        overrideAccess: true,
        context: { skipWorkflowHook: true },
      });

      await createAuditLogEntry({
        req,
        action: 'APPROVE',
        collection: 'submissions',
        docId: doc.id,
        summary: `Duyệt tiếp nhận ${doc.type} (${doc.trackingCode})`,
      });

      return updated;
    }

    const targetCollection = doc.targetCollection as
      | 'articles'
      | 'events'
      | 'products'
      | 'producers'
      | 'destinations'
      | undefined;

    if (!targetCollection) {
      throw new APIError(
        'Không thể duyệt: thiếu thông tin Phân hệ đích (Target Collection).',
        400,
        undefined,
        true,
      );
    }

    try {
      // 1. Copy image attachments (`image/*`) to `media` collection
      const copiedMediaIds: Array<number | string> = [];
      const attachments = Array.isArray(doc.attachments) ? doc.attachments : [];
      const privateDir = process.env.PRIVATE_UPLOAD_DIR || '/data/private';
      const creditText =
        (typeof doc.senderOrganization === 'string' && doc.senderOrganization.trim()) ||
        (typeof doc.senderName === 'string' ? doc.senderName.trim() : '');

      for (const item of attachments) {
        const fileId =
          typeof item === 'object' && item !== null && 'id' in item
            ? (item as { id: number | string }).id
            : item;
        if (!fileId) continue;

        const fileDoc = await req.payload.findByID({
          collection: 'submission-files',
          id: fileId,
          depth: 0,
          req,
          overrideAccess: true,
        });

        const mime = typeof fileDoc?.mimeType === 'string' ? fileDoc.mimeType : '';
        const filename = typeof fileDoc?.filename === 'string' ? fileDoc.filename : '';

        if (mime.startsWith('image/') && filename) {
          const fullPath = path.join(privateDir, path.basename(filename));
          const fileBuffer = await readFile(fullPath);

          const createdMedia = await req.payload.create({
            collection: 'media',
            data: {
              alt: '',
              credit: creditText,
              kind: 'IMAGE',
            },
            file: {
              data: fileBuffer,
              mimetype: mime,
              name: filename,
              size: fileBuffer.length,
            },
            req,
            overrideAccess: true,
            context: { skipAltValidation: true },
          });

          copiedMediaIds.push(createdMedia.id);
        }
      }

      // 2. Build draft data for targetCollection
      const lexicalBody = textToLexical(typeof doc.contentText === 'string' ? doc.contentText : '');
      const provinceId =
        typeof doc.province === 'object' && doc.province !== null && 'id' in doc.province
          ? (doc.province as { id: number | string }).id
          : doc.province ?? undefined;
      const firstMediaId = copiedMediaIds[0];

      const baseDraftData: Record<string, unknown> = {
        title: doc.title,
        excerpt: typeof doc.summary === 'string' ? doc.summary.slice(0, 300) : '',
        province: provinceId,
        sourceSubmission: doc.id,
        createdBy: req.user?.id,
        _status: 'draft',
        ...(firstMediaId ? { coverImage: firstMediaId } : {}),
      };

      if (targetCollection === 'articles') {
        const kind = (doc.targetKind as 'NEWS' | 'STORY' | 'INTEGRATION' | undefined) || 'NEWS';
        const defaultTopic =
          kind === 'STORY' ? 'CULTURE' : kind === 'INTEGRATION' ? 'OVERVIEW' : 'GENERAL';
        baseDraftData.kind = kind;
        baseDraftData.topic = defaultTopic;
        baseDraftData.content = lexicalBody;
        baseDraftData.authorName = creditText;
      } else if (targetCollection === 'events') {
        baseDraftData.category = 'OTHER';
        baseDraftData.startAt = nowIso;
        baseDraftData.endAt = nowIso;
        baseDraftData.content = lexicalBody;
      } else if (targetCollection === 'products') {
        baseDraftData.category = 'NONG_SAN_THUC_PHAM';
        baseDraftData.stars = 4;
        baseDraftData.description = lexicalBody;
        if (copiedMediaIds.length > 0) {
          baseDraftData.images = copiedMediaIds.slice(0, 8).map((id) => ({ media: id }));
        }
      } else if (targetCollection === 'producers') {
        baseDraftData.entityType = 'COOPERATIVE';
        baseDraftData.description = lexicalBody;
      } else if (targetCollection === 'destinations') {
        baseDraftData.kind = 'DESTINATION';
        baseDraftData.content = lexicalBody;
      }

      const createdDraft = await req.payload.create({
        collection: targetCollection,
        data: baseDraftData as never,
        draft: true,
        req,
        overrideAccess: true,
      });

      // 3. Record convertedTo on submission and write audit log
      const updatedSubmission = await req.payload.update({
        collection: 'submissions',
        id: doc.id,
        data: {
          convertedTo: {
            relationTo: targetCollection,
            value: createdDraft.id,
          },
          convertedAt: nowIso,
          reviewedBy: req.user?.id,
          reviewedAt: nowIso,
        },
        req,
        overrideAccess: true,
        context: { skipWorkflowHook: true },
      });

      await createAuditLogEntry({
        req,
        action: 'APPROVE',
        collection: 'submissions',
        docId: doc.id,
        summary: `Duyệt bài gửi ${doc.trackingCode} -> Tạo bản nháp ${targetCollection}#${createdDraft.id}`,
      });

      return updatedSubmission;
    } catch (error) {
      const errMsg =
        error instanceof Error
          ? error.message
          : 'Không thể khởi tạo bản nháp từ bài gửi. Giao dịch đã được hoàn tác.';
      throw new APIError(
        `Lỗi chuyển đổi bản nháp khi duyệt bài gửi: ${errMsg}`,
        400,
        undefined,
        true,
      );
    }
  }

  return doc;
};
