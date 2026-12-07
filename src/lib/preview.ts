import { getDocPath, type PublicCollectionSlug } from './paths';

export function createAdminPreviewUrl(collectionSlug: PublicCollectionSlug) {
  return (doc: Record<string, unknown>): string => {
    const path = getDocPath(collectionSlug, {
      slug: typeof doc.slug === 'string' ? doc.slug : '',
      kind: typeof doc.kind === 'string' ? doc.kind : undefined,
      key: typeof doc.key === 'string' ? doc.key : undefined,
    });
    const secret = process.env.PREVIEW_SECRET || '';
    const params = new URLSearchParams({
      secret,
      path,
    });
    return `/api/preview?${params.toString()}`;
  };
}
