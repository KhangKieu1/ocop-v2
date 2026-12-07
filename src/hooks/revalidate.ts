import { revalidatePath, revalidateTag } from 'next/cache';
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload';
import { getDocPath, type DocPathCollection } from '../lib/paths';

export function buildCollectionCacheTags(
  collectionSlug: string,
  doc: Record<string, unknown>,
  previousDoc?: Record<string, unknown>,
): string[] {
  const tags = new Set<string>();
  const slug = typeof doc.slug === 'string' ? doc.slug : '';
  const prevSlug = typeof previousDoc?.slug === 'string' ? previousDoc.slug : '';

  switch (collectionSlug) {
    case 'articles':
      tags.add('articles');
      if (slug) tags.add(`article:${slug}`);
      if (prevSlug) tags.add(`article:${prevSlug}`);
      break;
    case 'products':
      tags.add('products');
      if (slug) tags.add(`product:${slug}`);
      if (prevSlug) tags.add(`product:${prevSlug}`);
      break;
    case 'producers':
      tags.add('producers');
      if (slug) tags.add(`producer:${slug}`);
      if (prevSlug) tags.add(`producer:${prevSlug}`);
      break;
    case 'events':
      tags.add('events');
      if (slug) tags.add(`event:${slug}`);
      if (prevSlug) tags.add(`event:${prevSlug}`);
      break;
    case 'legal-documents':
      tags.add('legal-docs');
      break;
    case 'destinations':
      tags.add('destinations');
      if (slug) tags.add(`destination:${slug}`);
      if (prevSlug) tags.add(`destination:${prevSlug}`);
      break;
    case 'landing-pages': {
      const key = typeof doc.key === 'string' ? doc.key : '';
      if (key) tags.add(`landing:${key}`);
      break;
    }
    default:
      break;
  }

  if (doc.isFeatured || previousDoc?.isFeatured) {
    tags.add('home');
  }

  const statusChanged = doc._status !== previousDoc?._status;
  const archiveChanged = Boolean(doc.isArchived) !== Boolean(previousDoc?.isArchived);
  if (statusChanged || archiveChanged) {
    tags.add('sitemap');
    tags.add('home');
  }

  return Array.from(tags);
}

export function getListingPathsForDoc(
  collectionSlug: string,
  doc: Record<string, unknown>,
): string[] {
  const listPaths: string[] = [];

  switch (collectionSlug) {
    case 'articles': {
      const kind = typeof doc.kind === 'string' ? doc.kind : '';
      if (kind === 'NEWS') {
        listPaths.push(
          '/vi/tin-tuc-su-kien',
          '/vi/tin-tuc-su-kien/chinh-sach-va-co-che',
          '/vi/tin-tuc-su-kien/xuc-tien-thuong-mai',
          '/vi/tin-tuc-su-kien/ocop-dia-phuong',
        );
      } else if (kind === 'INTEGRATION') {
        listPaths.push(
          '/vi/ocop-hoi-nhap',
          '/vi/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te',
          '/vi/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te',
          '/vi/ocop-hoi-nhap/chuyen-doi-so-ocop',
        );
      } else if (kind === 'STORY') {
        listPaths.push(
          '/vi/cau-chuyen-ocop',
          '/vi/cau-chuyen-ocop/van-hoa-tinh-hoa-ban-dia',
          '/vi/cau-chuyen-ocop/phong-su-da-phuong-tien',
          '/vi/cau-chuyen-ocop/hanh-trinh-chu-the-ocop',
        );
      }
      break;
    }
    case 'products':
    case 'producers':
      listPaths.push(
        '/vi/san-pham-ocop',
        '/vi/san-pham-ocop/nong-san-va-thuc-pham',
        '/vi/san-pham-ocop/duoc-lieu-va-san-pham-suc-khoe',
        '/vi/san-pham-ocop/thu-cong-my-nghe',
        '/vi/san-pham-ocop/san-pham-theo-sao',
      );
      break;
    case 'destinations':
      listPaths.push(
        '/vi/diem-den-du-lich',
        '/vi/diem-den-du-lich/du-lich-sinh-thai-trai-nghiem-ocop',
        '/vi/diem-den-du-lich/lang-nghe-truyen-thong',
        '/vi/diem-den-du-lich/ban-do-ocop-viet-nam',
      );
      break;
    case 'events':
      listPaths.push('/vi/tin-tuc-su-kien', '/vi/tin-tuc-su-kien/xuc-tien-thuong-mai');
      break;
    case 'legal-documents':
      listPaths.push('/vi/tin-tuc-su-kien/chinh-sach-va-co-che');
      break;
    default:
      break;
  }

  return listPaths;
}

export async function triggerRevalidation(
  tags: string[],
  paths: string[],
  revalidateRootLayout = false,
): Promise<void> {
  for (const tag of tags) {
    try {
      revalidateTag(tag, { expire: 0 });
    } catch {
      // Safe no-op when invoked outside Next.js server request context (e.g., CLI seed / tests)
    }
  }

  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch {
      // Safe no-op outside Next.js server request context
    }
  }

  if (revalidateRootLayout) {
    try {
      revalidatePath('/vi', 'layout');
      revalidatePath('/', 'layout');
    } catch {
      // Safe no-op outside Next.js server request context
    }
  }

  if (process.env.IS_JOBS_WORKER === 'true') {
    const baseUrl = process.env.INTERNAL_WEB_URL || 'http://web:3000';
    const cronSecret = process.env.CRON_SECRET || '';
    try {
      await fetch(`${baseUrl}/api/internal/revalidate`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-cron-secret': cronSecret,
        },
        body: JSON.stringify({ tags, paths }),
      });
    } catch {
      // Do not fail database write if internal web notification fails
    }
  }
}

export const revalidateOnChange: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  collection,
}) => {
  const isPublished = doc._status === 'published';
  const wasPublished = previousDoc?._status === 'published';
  const archiveChanged = Boolean(doc.isArchived) !== Boolean(previousDoc?.isArchived);

  if (!isPublished && !wasPublished && !archiveChanged) {
    return doc;
  }

  const tags = buildCollectionCacheTags(
    collection.slug,
    doc as Record<string, unknown>,
    previousDoc as Record<string, unknown> | undefined,
  );

  const paths = new Set<string>(['/', '/vi']);
  for (const p of getListingPathsForDoc(collection.slug, doc as Record<string, unknown>)) {
    paths.add(p);
  }
  if (previousDoc) {
    for (const p of getListingPathsForDoc(collection.slug, previousDoc as Record<string, unknown>)) {
      paths.add(p);
    }
  }

  const currentPath = getDocPath(collection.slug as DocPathCollection, {
    slug: doc.slug,
    kind: doc.kind,
    key: doc.key,
  });
  if (currentPath) paths.add(currentPath);

  if (previousDoc?.slug && previousDoc.slug !== doc.slug) {
    const oldPath = getDocPath(collection.slug as DocPathCollection, {
      slug: previousDoc.slug,
      kind: previousDoc.kind,
      key: previousDoc.key,
    });
    if (oldPath) paths.add(oldPath);
  }

  await triggerRevalidation(tags, Array.from(paths));

  return doc;
};

export const revalidateOnDelete: CollectionAfterDeleteHook = async ({
  doc,
  id,
  req,
  collection,
}) => {
  const deletedId = doc?.id ?? id;
  if (deletedId !== undefined && deletedId !== null && req?.payload) {
    try {
      const existing = await req.payload.find({
        collection: 'search-index',
        where: {
          and: [
            { refCollection: { equals: collection.slug } },
            { refId: { equals: String(deletedId) } },
          ],
        },
        limit: 10,
        depth: 0,
        req,
        overrideAccess: true,
      });
      for (const item of existing.docs) {
        await req.payload.delete({
          collection: 'search-index',
          id: item.id,
          req,
          overrideAccess: true,
        });
      }
    } catch (err) {
      console.error(`[revalidateOnDelete] Lỗi dọn search-index (${collection.slug}#${deletedId}):`, err);
    }
  }

  const tags = buildCollectionCacheTags(
    collection.slug,
    (doc || {}) as Record<string, unknown>,
  );
  tags.push('home', 'sitemap');

  const paths = new Set<string>(['/', '/vi']);
  for (const p of getListingPathsForDoc(collection.slug, (doc || {}) as Record<string, unknown>)) {
    paths.add(p);
  }

  const currentPath = getDocPath(collection.slug as DocPathCollection, {
    slug: doc?.slug,
    kind: doc?.kind,
    key: doc?.key,
  });
  if (currentPath) paths.add(currentPath);

  await triggerRevalidation(Array.from(new Set(tags)), Array.from(paths));

  return doc;
};

export const revalidateGlobalOnChange: GlobalAfterChangeHook = async ({
  doc,
  global,
}) => {
  const isHome = global.slug === 'home';
  const tag = isHome ? 'home' : 'site-settings';
  const paths = ['/', '/vi'];
  await triggerRevalidation([tag], paths, !isHome);
  return doc;
};
