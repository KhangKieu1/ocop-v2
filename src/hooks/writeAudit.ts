import type { CollectionAfterChangeHook, PayloadRequest } from 'payload';

export type AuditAction =
  | 'CREATE'
  | 'UPDATE'
  | 'PUBLISH'
  | 'UNPUBLISH'
  | 'APPROVE'
  | 'REJECT'
  | 'DOWNLOAD_ATTACHMENT'
  | 'LOGIN'
  | 'PURGE';

export function extractRequestIp(req: PayloadRequest): string {
  const headers = req.headers;
  if (headers && typeof headers.get === 'function') {
    const forwarded = headers.get('x-forwarded-for');
    if (forwarded) {
      const firstIp = forwarded.split(',')[0]?.trim();
      if (firstIp) return firstIp;
    }
    const realIp = headers.get('x-real-ip');
    if (realIp) return realIp.trim();
  }
  return '127.0.0.1';
}

export async function createAuditLogEntry(params: {
  req: PayloadRequest;
  action: AuditAction;
  collection: string;
  docId: string | number;
  summary: string;
  actorId?: string | number | null;
   logIp?: boolean;
}): Promise<void> {
  const { req, action, collection, docId, summary, actorId, logIp = true } = params;

  try {
    const rawActor = actorId ?? req.user?.id;
    const numericActor =
      typeof rawActor === 'number'
        ? rawActor
        : typeof rawActor === 'string' && rawActor.trim() !== '' && Number.isFinite(Number(rawActor))
          ? Number(rawActor)
          : undefined;

    await req.payload.create({
      collection: 'audit-logs',
      data: {
        actor: numericActor,
        action,
        collection,
        docId: String(docId),
        summary: summary.slice(0, 300),
        ip: logIp ? extractRequestIp(req) : undefined,
      },
      req,
      overrideAccess: true,
    });
  } catch {
    // Non-fatal: prevent audit write errors from breaking primary operations
  }
}

export const writeAudit: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  operation,
  req,
  collection,
}) => {
  if (collection.slug === 'audit-logs' || collection.slug === 'search-index') {
    return doc;
  }

  let action: AuditAction = operation === 'create' ? 'CREATE' : 'UPDATE';

  if (doc._status === 'published' && previousDoc?._status !== 'published') {
    action = 'PUBLISH';
  } else if (
    previousDoc?._status === 'published' &&
    (doc._status === 'draft' || doc.isArchived === true)
  ) {
    action = 'UNPUBLISH';
  }

  const slugInfo = typeof doc.slug === 'string' && doc.slug ? ` (${doc.slug})` : '';
  const summary = `${action} trên ${collection.slug}#${doc.id}${slugInfo}`;

  await createAuditLogEntry({
    req,
    action,
    collection: collection.slug,
    docId: doc.id,
    summary,
  });

  return doc;
};
