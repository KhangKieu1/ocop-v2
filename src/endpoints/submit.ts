import path from 'node:path';
import type { Endpoint } from 'payload';
import { z } from 'zod';
import { extractRequestIp } from '../hooks/writeAudit';
import { ALLOWED_SUBMISSION_MIMES, verifyFileMagicBytes } from '../lib/fileValidation';
import { verifyTurnstileToken } from '../lib/turnstile';

const MAX_FILES = 5;
const MAX_SINGLE_FILE_BYTES = 20 * 1024 * 1024; // 20 MB
const MAX_TOTAL_FILES_BYTES = 50 * 1024 * 1024; // 50 MB
const MAX_SUBMISSIONS_PER_HOUR_PER_IP = 5;

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.pdf', '.docx']);

export const submissionSchema = z
  .object({
    type: z.enum(['ARTICLE', 'OCOP_PROFILE', 'ADVERTISEMENT', 'FEEDBACK'], {
      errorMap: () => ({ message: 'Loại thông tin gửi không hợp lệ.' }),
    }),
    targetCollection: z
      .enum(['articles', 'events', 'products', 'producers', 'destinations'])
      .optional(),
    targetKind: z.enum(['NEWS', 'STORY', 'INTEGRATION']).optional(),
    province: z.union([z.string(), z.number()]).optional(),
    senderName: z
      .string({ required_error: 'Vui lòng nhập họ và tên người gửi.' })
      .trim()
      .min(2, 'Họ và tên phải có ít nhất 2 ký tự.')
      .max(150, 'Họ và tên không vượt quá 150 ký tự.'),
    senderOrganization: z
      .string()
      .trim()
      .max(200, 'Tên đơn vị không vượt quá 200 ký tự.')
      .optional(),
    senderPhone: z
      .string({ required_error: 'Vui lòng nhập số điện thoại liên hệ.' })
      .trim()
      .regex(/^[0-9+\s().-]{8,20}$/, 'Số điện thoại không hợp lệ.'),
    senderEmail: z
      .string({ required_error: 'Vui lòng nhập địa chỉ email.' })
      .trim()
      .email('Địa chỉ email không hợp lệ.'),
    title: z
      .string({ required_error: 'Vui lòng nhập tiêu đề.' })
      .trim()
      .min(5, 'Tiêu đề phải có ít nhất 5 ký tự.')
      .max(350, 'Tiêu đề không được vượt quá 350 ký tự.'),
    summary: z
      .string({ required_error: 'Vui lòng nhập tóm tắt nội dung.' })
      .trim()
      .min(10, 'Tóm tắt phải có ít nhất 10 ký tự.')
      .max(1000, 'Tóm tắt không được vượt quá 1.000 ký tự.'),
    contentText: z
      .string({ required_error: 'Vui lòng nhập nội dung chi tiết.' })
      .trim()
      .min(20, 'Nội dung chi tiết phải có ít nhất 20 ký tự.')
      .max(20000, 'Nội dung chi tiết không được vượt quá 20.000 ký tự.'),
    consent: z.literal(true, {
      errorMap: () => ({
        message: 'Bạn phải đồng ý với Chính sách bảo vệ dữ liệu cá nhân trước khi gửi.',
      }),
    }),
    consentVersion: z.string().trim().min(1).default('2026-12-v1'),
    turnstileToken: z.string({ required_error: 'Vui lòng xác thực bảo mật Captcha.' }).min(1),
  })
  .superRefine((val, ctx) => {
    if (
      (val.type === 'ARTICLE' || val.type === 'OCOP_PROFILE') &&
      !val.targetCollection
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['targetCollection'],
        message: 'Vui lòng chọn chuyên mục đích cho bài viết hoặc hồ sơ OCOP.',
      });
    }
  });

interface UploadedFileCandidate {
  name: string;
  mimetype: string;
  size: number;
  data: Buffer;
}

export const submitEndpoint: Endpoint = {
  path: '/public/submissions',
  method: 'post',
  handler: async (req) => {
    const submitterIp = extractRequestIp(req);
    const rawUa = req.headers.get('user-agent') || '';
    const submitterUserAgent = rawUa.slice(0, 300);

    // 1. Database-backed rate limit: max 5 submissions per hour per IP (Checklist E2)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const recentSubmissions = await req.payload.find({
      collection: 'submissions',
      where: {
        and: [
          { submitterIp: { equals: submitterIp } },
          { createdAt: { greater_than_equal: oneHourAgo } },
        ],
      },
      limit: MAX_SUBMISSIONS_PER_HOUR_PER_IP,
      depth: 0,
      overrideAccess: true,
    });

    if (recentSubmissions.totalDocs >= MAX_SUBMISSIONS_PER_HOUR_PER_IP) {
      return Response.json(
        {
          error:
            'Bạn đã gửi vượt quá giới hạn cho phép (tối đa 5 lần trong 1 giờ). Vui lòng thử lại sau.',
        },
        { status: 429 },
      );
    }

    // 2. Parse multipart/form-data or application/json
    let rawFields: Record<string, unknown> = {};
    const uploadedFiles: UploadedFileCandidate[] = [];

    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data') && typeof req.formData === 'function') {
      const formData = await req.formData();
      for (const [key, value] of formData.entries()) {
        if (typeof value === 'string') {
          rawFields[key] = value;
        } else if (value && typeof value === 'object' && 'arrayBuffer' in value) {
          const fileObj = value as File;
          if (fileObj.size > 0) {
            const arrayBuffer = await fileObj.arrayBuffer();
            uploadedFiles.push({
              name: fileObj.name || 'attachment',
              mimetype: fileObj.type || 'application/octet-stream',
              size: fileObj.size,
              data: Buffer.from(arrayBuffer),
            });
          }
        }
      }
    } else if (typeof req.json === 'function') {
      try {
        rawFields = (await req.json()) as Record<string, unknown>;
      } catch {
        return Response.json(
          { error: 'Dữ liệu gửi lên không đúng định dạng.' },
          { status: 400 },
        );
      }
    }

    const parsedInput = submissionSchema.safeParse({
      type: rawFields.type,
      targetCollection: rawFields.targetCollection || undefined,
      targetKind: rawFields.targetKind || undefined,
      province: rawFields.province || undefined,
      senderName: rawFields.senderName,
      senderOrganization: rawFields.senderOrganization || undefined,
      senderPhone: rawFields.senderPhone,
      senderEmail: rawFields.senderEmail,
      title: rawFields.title,
      summary: rawFields.summary,
      contentText: rawFields.contentText,
      consent: rawFields.consent === true || rawFields.consent === 'true',
      consentVersion:
        typeof rawFields.consentVersion === 'string' && rawFields.consentVersion.trim()
          ? rawFields.consentVersion.trim()
          : '2026-12-v1',
      turnstileToken:
        rawFields.turnstileToken || rawFields['cf-turnstile-response'] || '',
    });

    if (!parsedInput.success) {
      const firstIssue = parsedInput.error.issues[0];
      return Response.json(
        {
          error: firstIssue?.message || 'Dữ liệu biểu mẫu không hợp lệ.',
        },
        { status: 400 },
      );
    }

    const validData = parsedInput.data;

    // 3. Verify Cloudflare Turnstile token (Checklist E1)
    const captchaValid = await verifyTurnstileToken(validData.turnstileToken, submitterIp);
    if (!captchaValid) {
      return Response.json(
        { error: 'Xác thực chống spam (Turnstile Captcha) không hợp lệ hoặc đã hết hạn.' },
        { status: 400 },
      );
    }

    // 4. Validate attachments count, sizes, extensions, and magic bytes (Checklist E1)
    if (uploadedFiles.length > MAX_FILES) {
      return Response.json(
        { error: `Chỉ được phép đính kèm tối đa ${MAX_FILES} tệp.` },
        { status: 400 },
      );
    }

    let totalBytes = 0;
    for (const file of uploadedFiles) {
      if (file.size > MAX_SINGLE_FILE_BYTES) {
        return Response.json(
          { error: `Tệp "${file.name}" vượt quá dung lượng tối đa 20 MB/tệp.` },
          { status: 400 },
        );
      }
      totalBytes += file.size;
      if (totalBytes > MAX_TOTAL_FILES_BYTES) {
        return Response.json(
          { error: 'Tổng dung lượng các tệp đính kèm không được vượt quá 50 MB.' },
          { status: 400 },
        );
      }

      const ext = path.extname(file.name).toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        return Response.json(
          {
            error: `Đuôi tệp "${ext || 'không xác định'}" không được hỗ trợ. Chỉ nhận: JPG, PNG, WEBP, PDF, DOCX.`,
          },
          { status: 400 },
        );
      }

      try {
        await verifyFileMagicBytes(file.data, file.mimetype, ALLOWED_SUBMISSION_MIMES);
      } catch (err) {
        return Response.json(
          {
            error:
              err instanceof Error
                ? err.message
                : `Nội dung tệp "${file.name}" không khớp với định dạng cho phép.`,
          },
          { status: 400 },
        );
      }
    }

    // 5. Store private attachment files and create submission record
    try {
      const attachmentIds: Array<number | string> = [];

      for (const file of uploadedFiles) {
        const verified = await verifyFileMagicBytes(
          file.data,
          file.mimetype,
          ALLOWED_SUBMISSION_MIMES,
        );
        const createdFile = await req.payload.create({
          collection: 'submission-files',
          data: {
            originalName: file.name,
            sizeBytes: file.size,
            sha256: verified.sha256,
          },
          file: {
            data: file.data,
            mimetype: verified.mime,
            name: file.name,
            size: file.size,
          },
          overrideAccess: true,
        });
        attachmentIds.push(createdFile.id);
      }

      const createdSubmission = await req.payload.create({
        collection: 'submissions',
        data: {
          type: validData.type,
          targetCollection: validData.targetCollection,
          targetKind: validData.targetKind,
          province: validData.province ? Number(validData.province) || validData.province : undefined,
          senderName: validData.senderName,
          senderOrganization: validData.senderOrganization,
          senderPhone: validData.senderPhone,
          senderEmail: validData.senderEmail,
          title: validData.title,
          summary: validData.summary,
          contentText: validData.contentText,
          attachments: attachmentIds,
          consentAt: new Date().toISOString(),
          consentVersion: validData.consentVersion,
          submitterIp,
          submitterUserAgent,
          status: 'PENDING',
        } as never,
        overrideAccess: true,
      });

      // Link each submission-file back to the parent submission
      for (const fileId of attachmentIds) {
        await req.payload.update({
          collection: 'submission-files',
          id: fileId,
          data: {
            submission: createdSubmission.id,
          },
          overrideAccess: true,
        });
      }

      return Response.json(
        {
          trackingCode: createdSubmission.trackingCode,
        },
        { status: 201 },
      );
    } catch {
      return Response.json(
        {
          error: 'Đã xảy ra lỗi khi lưu hồ sơ gửi bài. Vui lòng thử lại sau.',
        },
        { status: 500 },
      );
    }
  },
};
