import type { CollectionBeforeValidateHook } from 'payload';
import { slugify } from '../lib/normalize';

function extractLocalizedString(val: unknown): string {
  if (typeof val === 'string') return val;
  if (val && typeof val === 'object') {
    const record = val as Record<string, unknown>;
    if (typeof record.vi === 'string' && record.vi.trim()) return record.vi;
    if (typeof record.en === 'string' && record.en.trim()) return record.en;
  }
  return '';
}

export function createEnsureSlugHook(sourceField = 'title'): CollectionBeforeValidateHook {
  return async ({ data, originalDoc, req, collection, operation }) => {
    if (!data) return data;

    const rawSlug = typeof data.slug === 'string' && data.slug.trim() ? data.slug : '';
    const sourceValue =
      extractLocalizedString(data[sourceField]) ||
      extractLocalizedString(originalDoc?.[sourceField]);

    const baseSlug = slugify(rawSlug || sourceValue);
    if (!baseSlug) {
      return data;
    }

    // If slug did not change on update, keep it as-is
    if (operation === 'update' && originalDoc?.slug === baseSlug) {
      data.slug = baseSlug;
      return data;
    }

    let candidate = baseSlug;
    let suffix = 2;
    const currentId = originalDoc?.id;

    while (suffix <= 50) {
      const existing = await req.payload.find({
        collection: collection.slug,
        where: {
          and: [
            { slug: { equals: candidate } },
            ...(currentId ? [{ id: { not_equals: currentId } }] : []),
          ],
        },
        limit: 1,
        depth: 0,
        req,
        overrideAccess: true,
      });

      if (existing.totalDocs === 0) {
        break;
      }

      candidate = `${baseSlug}-${suffix}`;
      suffix += 1;
    }

    data.slug = candidate;
    return data;
  };
}

export const ensureSlug: CollectionBeforeValidateHook = createEnsureSlugHook('title');
