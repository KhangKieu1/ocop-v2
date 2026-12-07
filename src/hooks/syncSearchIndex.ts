import type { CollectionAfterChangeHook, Payload } from 'payload';
import { lexicalToPlainText } from '../lib/lexicalText';
import { normalize } from '../lib/normalize';
import { getDocPath, type DocPathCollection } from '../lib/paths';

export type SearchIndexType =
  | 'ARTICLE'
  | 'PRODUCT'
  | 'PRODUCER'
  | 'EVENT'
  | 'LEGAL'
  | 'DESTINATION';

export const COLLECTION_TO_SEARCH_TYPE: Record<string, SearchIndexType> = {
  articles: 'ARTICLE',
  products: 'PRODUCT',
  producers: 'PRODUCER',
  events: 'EVENT',
  'legal-documents': 'LEGAL',
  destinations: 'DESTINATION',
};

function extractText(val: unknown): string {
  if (typeof val === 'string') return val;
  if (val && typeof val === 'object') {
    const rec = val as Record<string, unknown>;
    if (typeof rec.vi === 'string') return rec.vi;
    if (typeof rec.en === 'string') return rec.en;
  }
  return '';
}

function toNumericId(val: unknown): number | null {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string' && val.trim() !== '') {
    const parsed = Number(val);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function extractMediaId(doc: Record<string, unknown>): number | null {
  const cover = doc.coverImage;
  const directCover = toNumericId(cover);
  if (directCover !== null) return directCover;
  if (cover && typeof cover === 'object' && 'id' in cover) {
    return toNumericId((cover as { id: unknown }).id);
  }

  // Fallback for products which use `images` array
  if (Array.isArray(doc.images) && doc.images.length > 0) {
    const first = doc.images[0] as Record<string, unknown> | undefined;
    const media = first?.media ?? first?.image ?? first;
    const directMedia = toNumericId(media);
    if (directMedia !== null) return directMedia;
    if (media && typeof media === 'object' && 'id' in media) {
      return toNumericId((media as { id: unknown }).id);
    }
  }

  return null;
}

function extractProvinceId(province: unknown): string | null {
  if (typeof province === 'number' || typeof province === 'string') {
    return String(province);
  }
  if (province && typeof province === 'object' && 'id' in province) {
    return String((province as { id: number | string }).id);
  }
  return null;
}

export async function syncDocumentToSearchIndex(params: {
  payload: Payload;
  collectionSlug: string;
  doc: Record<string, unknown>;
  req?: Parameters<CollectionAfterChangeHook>[0]['req'];
}): Promise<void> {
  const { payload, collectionSlug, doc, req } = params;
  const searchType = COLLECTION_TO_SEARCH_TYPE[collectionSlug];
  if (!searchType || !doc.id) return;

  const refId = String(doc.id);
  const isPublished = doc._status === 'published' && doc.isArchived !== true;

  const existing = await payload.find({
    collection: 'search-index',
    where: {
      and: [
        { refCollection: { equals: collectionSlug } },
        { refId: { equals: refId } },
      ],
    },
    limit: 10,
    depth: 0,
    ...(req ? { req } : {}),
    overrideAccess: true,
  });

  if (!isPublished) {
    for (const item of existing.docs) {
      await payload.delete({
        collection: 'search-index',
        id: item.id,
        ...(req ? { req } : {}),
        overrideAccess: true,
      });
    }
    return;
  }

  const title = extractText(doc.title);
  const excerpt = extractText(doc.excerpt);

  let rawBody = '';
  if (collectionSlug === 'legal-documents') {
    const docNum = typeof doc.documentNumber === 'string' ? doc.documentNumber : '';
    const issuer = typeof doc.issuer === 'string' ? doc.issuer : '';
    rawBody = `${docNum} ${issuer}`.trim();
  } else {
    rawBody = lexicalToPlainText(doc.content ?? doc.description);
  }

  const path = getDocPath(
    collectionSlug as DocPathCollection,
    {
      slug: typeof doc.slug === 'string' ? doc.slug : '',
      kind: typeof doc.kind === 'string' ? doc.kind : undefined,
    },
    'vi',
  );

  const indexData = {
    type: searchType,
    refCollection: collectionSlug,
    refId,
    title,
    titleNorm: normalize(title),
    excerpt: excerpt || undefined,
    excerptNorm: normalize(excerpt),
    bodyNorm: normalize(rawBody).slice(0, 5000),
    path,
    coverImage: extractMediaId(doc) ?? undefined,
    provinceId: extractProvinceId(doc.province) ?? undefined,
    publishedAt:
      (typeof doc.publishedAt === 'string' && doc.publishedAt) ||
      (typeof doc.updatedAt === 'string' && doc.updatedAt) ||
      new Date().toISOString(),
  };

  const firstExisting = existing.docs[0];
  if (firstExisting) {
    await payload.update({
      collection: 'search-index',
      id: firstExisting.id,
      data: indexData,
      ...(req ? { req } : {}),
      overrideAccess: true,
    });
  } else {
    await payload.create({
      collection: 'search-index',
      data: indexData,
      ...(req ? { req } : {}),
      overrideAccess: true,
    });
  }
}

export const syncSearchIndex: CollectionAfterChangeHook = async ({
  doc,
  req,
  collection,
}) => {
  await syncDocumentToSearchIndex({
    payload: req.payload,
    collectionSlug: collection.slug,
    doc: doc as Record<string, unknown>,
    req,
  });
  return doc;
};
