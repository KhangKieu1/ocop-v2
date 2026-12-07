import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Endpoint } from 'payload';
import { createAuditLogEntry } from '../hooks/writeAudit';

export const downloadSubmissionFileEndpoint: Endpoint = {
  path: '/submission-files/:id/download',
  method: 'get',
  handler: async (req) => {
    const userRole = req.user?.role;
    if (userRole !== 'admin' && userRole !== 'editor') {
      return Response.json(
        { error: 'Bạn không có quyền tải tệp đính kèm này.' },
        { status: 403 },
      );
    }

    const id = req.routeParams?.id as string | number | undefined;
    if (!id) {
      return Response.json({ error: 'Thiếu mã tệp đính kèm.' }, { status: 400 });
    }

    let fileDoc: Record<string, unknown> | null = null;
    try {
      fileDoc = (await req.payload.findByID({
        collection: 'submission-files',
        id,
        depth: 0,
        req,
        overrideAccess: true,
      })) as unknown as Record<string, unknown>;
    } catch {
      fileDoc = null;
    }

    if (!fileDoc || typeof fileDoc.filename !== 'string') {
      return Response.json({ error: 'Không tìm thấy tệp đính kèm.' }, { status: 404 });
    }

    const privateDir = path.resolve(process.env.PRIVATE_UPLOAD_DIR || '/data/private');
    const safeFilename = path.basename(fileDoc.filename);
    const fullFilePath = path.resolve(privateDir, safeFilename);

    // Prevent path traversal outside PRIVATE_UPLOAD_DIR
    if (!fullFilePath.startsWith(privateDir)) {
      return Response.json({ error: 'Đường dẫn tệp không hợp lệ.' }, { status: 400 });
    }

    try {
      const fileBuffer = await readFile(fullFilePath);
      const originalName =
        typeof fileDoc.originalName === 'string' && fileDoc.originalName.trim()
          ? fileDoc.originalName.trim()
          : safeFilename;
      const mimeType =
        typeof fileDoc.mimeType === 'string' && fileDoc.mimeType
          ? fileDoc.mimeType
          : 'application/octet-stream';

      await createAuditLogEntry({
        req,
        action: 'DOWNLOAD_ATTACHMENT',
        collection: 'submission-files',
        docId: String(id),
        summary: `Tải tệp đính kèm submission-files#${id}`,
      });

      return new Response(new Uint8Array(fileBuffer), {
        status: 200,
        headers: {
          'Content-Type': mimeType,
          'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(originalName)}`,
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'private, no-store',
        },
      });
    } catch {
      return Response.json(
        { error: 'Không thể đọc tệp đính kèm trên máy chủ.' },
        { status: 404 },
      );
    }
  },
};
