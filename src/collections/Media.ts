import { randomUUID } from 'node:crypto';
import { APIError, type CollectionConfig } from 'payload';
import { isEditorOrAbove, isStaff, noDelete } from '../access';
import { ALLOWED_MEDIA_MIMES, verifyFileMagicBytes } from '../lib/fileValidation';

const MAX_MEDIA_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

function hasLocalizedValue(val: unknown): boolean {
  if (typeof val === 'string') return val.trim().length > 0;
  if (val && typeof val === 'object') {
    const record = val as Record<string, unknown>;
    return Object.values(record).some((v) => typeof v === 'string' && v.trim().length > 0);
  }
  return false;
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Tệp ảnh / Tài liệu',
    plural: 'Kho ảnh & Tài liệu PDF',
  },
  admin: {
    group: 'Kho ảnh & Từ khóa',
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'kind', 'mimeType', 'filesize', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: isStaff,
    update: isEditorOrAbove,
    delete: noDelete,
  },
  upload: {
    staticDir: process.env.MEDIA_DIR || '/data/media',
    mimeTypes: Object.keys(ALLOWED_MEDIA_MIMES),
    imageSizes: [
      {
        name: 'adminThumb',
        width: 400,
      },
    ],
    adminThumbnail: 'adminThumb',
  },
  hooks: {
    beforeOperation: [
      async ({ args, operation, req }) => {
        if ((operation === 'create' || operation === 'update') && req.file) {
          if (req.file.size > MAX_MEDIA_FILE_SIZE) {
            throw new APIError('Dung lượng tệp vượt quá giới hạn 20 MB.', 400, undefined, true);
          }

          try {
            const verified = await verifyFileMagicBytes(
              req.file.data,
              req.file.mimetype,
              ALLOWED_MEDIA_MIMES,
            );
            req.file.name = `${randomUUID()}.${verified.ext}`;
            req.file.mimetype = verified.mime;
          } catch (error) {
            const message =
              error instanceof Error
                ? error.message
                : 'Tệp tải lên không hợp lệ hoặc không đúng định dạng.';
            throw new APIError(message, 400, undefined, true);
          }
        }
        return args;
      },
    ],
    beforeValidate: [
      ({ data, originalDoc, req }) => {
        if (!data) return data;

        const mimeType =
          req.file?.mimetype ||
          (typeof data.mimeType === 'string' ? data.mimeType : '') ||
          (typeof originalDoc?.mimeType === 'string' ? originalDoc.mimeType : '');

        const isImage = mimeType.startsWith('image/');
        data.kind = isImage ? 'IMAGE' : 'DOCUMENT';

        const altValue = data.alt ?? originalDoc?.alt;
        // Require alt text for images unless created internally during submission draft conversion
        const isInternalDraftCopy = Boolean(req.context?.skipAltValidation);
        if (isImage && !isInternalDraftCopy && !hasLocalizedValue(altValue)) {
          throw new APIError(
            'Văn bản thay thế (Alt) là bắt buộc khi tải lên hình ảnh.',
            400,
            undefined,
            true,
          );
        }

        return data;
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Văn bản thay thế (Alt)',
      localized: true,
      admin: {
        description: 'Mô tả hình ảnh cho người khiếm thị và công cụ tìm kiếm (bắt buộc với ảnh).',
      },
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Chú thích ảnh',
      localized: true,
    },
    {
      name: 'credit',
      type: 'text',
      label: 'Nguồn / Tác giả ảnh',
    },
    {
      name: 'kind',
      type: 'select',
      label: 'Loại tệp',
      defaultValue: 'IMAGE',
      options: [
        { label: 'Hình ảnh', value: 'IMAGE' },
        { label: 'Tài liệu (PDF)', value: 'DOCUMENT' },
      ],
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Hệ thống tự động cập nhật Hình ảnh hoặc Tài liệu (PDF) ngay sau khi Lưu.',
      },
    },
  ],
};
