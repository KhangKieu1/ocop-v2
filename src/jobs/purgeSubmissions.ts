import { unlink } from 'node:fs/promises';
import path from 'node:path';
import type { Payload, TaskConfig } from 'payload';

export async function runPurgeRejectedSubmissions(
  payload: Payload,
  now = new Date(),
): Promise<{ purgedCount: number }> {
  const nowIso = now.toISOString();
  const privateDir = path.resolve(process.env.PRIVATE_UPLOAD_DIR || '/data/private');

  const expired = await payload.find({
    collection: 'submissions',
    where: {
      and: [
        { status: { equals: 'REJECTED' } },
        { purgeAt: { less_than_equal: nowIso } },
      ],
    },
    limit: 100,
    depth: 0,
    overrideAccess: true,
  });

  let purgedCount = 0;

  for (const sub of expired.docs) {
    const attachments = Array.isArray(sub.attachments) ? sub.attachments : [];

    for (const item of attachments) {
      const fileId =
        typeof item === 'object' && item !== null && 'id' in item
          ? (item as { id: number | string }).id
          : item;
      if (!fileId) continue;

      try {
        const fileDoc = await payload.findByID({
          collection: 'submission-files',
          id: fileId,
          depth: 0,
          overrideAccess: true,
        });

        if (fileDoc?.filename && typeof fileDoc.filename === 'string') {
          const safeFilename = path.basename(fileDoc.filename);
          const fullPath = path.resolve(privateDir, safeFilename);
          if (fullPath.startsWith(privateDir)) {
            await unlink(fullPath).catch(() => undefined);
          }
        }

        await payload.delete({
          collection: 'submission-files',
          id: fileId,
          overrideAccess: true,
        });
      } catch {
        // Idempotent: ignore if file or record was already removed
      }
    }

    await payload.delete({
      collection: 'submissions',
      id: sub.id,
      overrideAccess: true,
    });

    await payload.create({
      collection: 'audit-logs',
      data: {
        action: 'PURGE',
        collection: 'submissions',
        docId: String(sub.id),
        summary: `Tự động xóa vĩnh viễn hồ sơ từ chối quá hạn (${sub.trackingCode})`,
      },
      overrideAccess: true,
    });

    purgedCount += 1;
  }

  return { purgedCount };
}

export async function runAnonymizeApprovedSubmissions(
  payload: Payload,
  now = new Date(),
): Promise<{ anonymizedCount: number }> {
  // 24 months ago from now
  const cutoff = new Date(now.getTime());
  cutoff.setMonth(cutoff.getMonth() - 24);
  const cutoffIso = cutoff.toISOString();

  const candidates = await payload.find({
    collection: 'submissions',
    where: {
      and: [
        { status: { equals: 'APPROVED' } },
        { reviewedAt: { less_than_equal: cutoffIso } },
        { senderEmail: { not_equals: 'anonymized@ocop.local' } },
      ],
    },
    limit: 100,
    depth: 0,
    overrideAccess: true,
  });

  let anonymizedCount = 0;

  for (const sub of candidates.docs) {
    await payload.update({
      collection: 'submissions',
      id: sub.id,
      data: {
        senderName: '[Đã ẩn danh]',
        senderOrganization: '',
        senderPhone: '0000000000',
        senderEmail: 'anonymized@ocop.local',
        submitterIp: '',
        submitterUserAgent: '',
      },
      overrideAccess: true,
      context: { skipWorkflowHook: true },
    });
    anonymizedCount += 1;
  }

  return { anonymizedCount };
}

export async function runReportStaleSubmissions(
  payload: Payload,
  now = new Date(),
): Promise<{ staleCount: number }> {
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const stale = await payload.find({
    collection: 'submissions',
    where: {
      and: [
        { status: { equals: 'PENDING' } },
        { createdAt: { less_than_equal: sevenDaysAgo } },
      ],
    },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });

  if (stale.totalDocs > 0) {
    payload.logger.warn(
      `[OCOP Jobs] Có ${stale.totalDocs} hồ sơ gửi bài đang ở trạng thái PENDING quá 7 ngày cần biên tập viên xử lý.`,
    );
  }

  return { staleCount: stale.totalDocs };
}

export const purgeRejectedSubmissionsTask: TaskConfig<'purgeRejectedSubmissions'> = {
  slug: 'purgeRejectedSubmissions',
  label: 'Dọn dẹp hồ sơ từ chối quá hạn (02:00 hằng ngày)',
  schedule: [
    {
      cron: '0 2 * * *',
      queue: 'default',
    },
  ],
  handler: async ({ req }) => {
    const result = await runPurgeRejectedSubmissions(req.payload);
    return {
      output: result,
    };
  },
};

export const anonymizeApprovedSubmissionsTask: TaskConfig<'anonymizeApprovedSubmissions'> = {
  slug: 'anonymizeApprovedSubmissions',
  label: 'Ẩn danh dữ liệu cá nhân hồ sơ đã duyệt sau 24 tháng (02:30 hằng ngày)',
  schedule: [
    {
      cron: '30 2 * * *',
      queue: 'default',
    },
  ],
  handler: async ({ req }) => {
    const result = await runAnonymizeApprovedSubmissions(req.payload);
    return {
      output: result,
    };
  },
};

export const reportStaleSubmissionsTask: TaskConfig<'reportStaleSubmissions'> = {
  slug: 'reportStaleSubmissions',
  label: 'Báo cáo hồ sơ tồn đọng quá 7 ngày (08:00 hằng ngày)',
  schedule: [
    {
      cron: '0 8 * * *',
      queue: 'default',
    },
  ],
  handler: async ({ req }) => {
    const result = await runReportStaleSubmissions(req.payload);
    return {
      output: result,
    };
  },
};

export const ocopJobTasks = [
  purgeRejectedSubmissionsTask,
  anonymizeApprovedSubmissionsTask,
  reportStaleSubmissionsTask,
];
