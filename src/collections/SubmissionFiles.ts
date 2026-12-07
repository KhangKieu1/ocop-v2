import { randomUUID } from 'node:crypto';
import { APIError, type CollectionConfig } from 'payload';
import { isEditorOrAbove, noDelete } from '../access';
import { ALLOWED_SUBMISSION_MIMES, verifyFileMagicBytes } from '../lib/fileValidation';

export const MAX_SUBMISSION_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

export const SubmissionFiles: CollectionConfig = {
  slug: 'submission-files',
  labels: {
    singular: 'Tệp đính kèm',
    plural: 'Tệp đính kèm từ bạn đọc',
  },
  admin: {
    group: 'Tiếp nhận từ bạn đọc',
    useAsTitle: 'originalName',
    defaultColumns: ['originalName', 'mimeType', 'sizeBytes', 'createdAt'],
    hidden: true,
  },
  access: {
    read: isEditorOrAbove,
    create: () => false, // Only created via POST /api/public/submissions with overrideAccess
    update: () => false,
    delete: noDelete, // Only deleted by purge job with overrideAccess
  },
  upload: {
    staticDir: process.env.PRIVATE_UPLOAD_DIR || '/data/private',
    disableLocalStorage: false,
    mimeTypes: Object.keys(ALLOWED_SUBMISSION_MIMES),
  },
  hooks: {
    beforeOperation: [
      async ({ args, operation, req }) => {
        if (operation === 'create' && req.file) {
          if (req.file.size > MAX_SUBMISSION_FILE_SIZE) {
            throw new APIError(
              'Dung lượng tệp đính kèm vượt quá giới hạn 20 MB.',
              400,
              undefined,
              true,
            );
          }

          try {
            const verified = await verifyFileMagicBytes(
              req.file.data,
              req.file.mimetype,
              ALLOWED_SUBMISSION_MIMES,
            );
            const originalName = req.file.name;
            req.file.name = `${randomUUID()}.${verified.ext}`;
            req.file.mimetype = verified.mime;

            if (args.data && typeof args.data === 'object') {
              const dataObj = args.data as Record<string, unknown>;
              if (!dataObj.originalName) dataObj.originalName = originalName;
              dataObj.sizeBytes = req.file.size;
              dataObj.sha256 = verified.sha256;
            }
          } catch (error) {
            const message =
              error instanceof Error
                ? error.message
                : 'Tệp đính kèm không hợp lệ hoặc không đúng định dạng.';
            throw new APIError(message, 400, undefined, true);
          }
        }
        return args;
      },
    ],
  },
  fields: [
    {
      name: 'submission',
      type: 'relationship',
      relationTo: 'submissions',
      label: 'Hồ sơ gửi bài',
      index: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'originalName',
      type: 'text',
      label: 'Tên tệp gốc',
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'sizeBytes',
      type: 'number',
      label: 'Dung lượng (Bytes)',
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'sha256',
      type: 'text',
      label: 'Mã băm SHA-256',
      required: true,
      admin: {
        readOnly: true,
      },
    },
  ],
};
