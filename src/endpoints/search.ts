import type { Endpoint, Where } from 'payload';
import { extractRequestIp } from '../hooks/writeAudit';
import { normalize } from '../lib/normalize';

const searchRateLimitMap = new Map<string, { count: number; resetAt: number }>();
const MAX_SEARCH_PER_MINUTE = 60;

export function checkSearchRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = searchRateLimitMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    searchRateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 1000 });
    return true;
  }
  if (entry.count >= MAX_SEARCH_PER_MINUTE) {
    return false;
  }
  entry.count += 1;
  return true;
}

const VALID_SEARCH_TYPES = new Set([
  'ARTICLE',
  'PRODUCT',
  'PRODUCER',
  'EVENT',
  'LEGAL',
  'DESTINATION',
]);

export const searchEndpoint: Endpoint = {
  path: '/public/search',
  method: 'get',
  handler: async (req) => {
    const ip = extractRequestIp(req);
    if (!checkSearchRateLimit(ip)) {
      return Response.json(
        { error: 'Tần suất tìm kiếm vượt quá giới hạn (60 lần/phút). Vui lòng thử lại sau.' },
        { status: 429 },
      );
    }

    const url = new URL(req.url || 'http://localhost');
    const rawQ = url.searchParams.get('q') || '';
    const qNorm = normalize(rawQ);

    if (qNorm.length < 2) {
      return Response.json(
        { error: 'Từ khóa tìm kiếm phải có ít nhất 2 ký tự.' },
        { status: 400 },
      );
    }

    const typeParam = (url.searchParams.get('type') || 'ALL').toUpperCase();
    const provinceParam = (url.searchParams.get('province') || '').trim();
    const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10) || 1);
    const pageSize = Math.min(
      50,
      Math.max(1, parseInt(url.searchParams.get('pageSize') || '12', 10) || 12),
    );

    const words = qNorm.split(/\s+/).filter(Boolean);

    const baseFilters: Where[] = [];
    if (typeParam !== 'ALL' && VALID_SEARCH_TYPES.has(typeParam)) {
      baseFilters.push({ type: { equals: typeParam } });
    }
    if (provinceParam) {
      baseFilters.push({ provinceId: { equals: provinceParam } });
    }

    // Pass 1: every word matches in `titleNorm`
    const titleWordsFilter: Where = {
      and: [
        ...baseFilters,
        ...words.map((w) => ({
          titleNorm: { contains: w },
        })),
      ],
    };

    // Pass 2: every word matches in `excerptNorm` OR `bodyNorm`
    const bodyWordClauses: Where[] = words.map((w): Where => {
      const excerptClause: Where = { excerptNorm: { contains: w } };
      const bodyClause: Where = { bodyNorm: { contains: w } };
      return { or: [excerptClause, bodyClause] };
    });
    const bodyWordsFilter: Where = {
      and: [...baseFilters, ...bodyWordClauses],
    };

    const [titleResults, bodyResults] = await Promise.all([
      req.payload.find({
        collection: 'search-index',
        where: titleWordsFilter,
        sort: '-publishedAt',
        limit: 200,
        depth: 1,
        overrideAccess: true,
      }),
      req.payload.find({
        collection: 'search-index',
        where: bodyWordsFilter,
        sort: '-publishedAt',
        limit: 200,
        depth: 1,
        overrideAccess: true,
      }),
    ]);

    const seenIds = new Set<string | number>();
    const combinedDocs: Array<Record<string, unknown>> = [];

    for (const doc of titleResults.docs) {
      seenIds.add(doc.id);
      combinedDocs.push(doc as unknown as Record<string, unknown>);
    }
    for (const doc of bodyResults.docs) {
      if (!seenIds.has(doc.id)) {
        seenIds.add(doc.id);
        combinedDocs.push(doc as unknown as Record<string, unknown>);
      }
    }

    const facets: Record<string, number> = {
      ARTICLE: 0,
      PRODUCT: 0,
      PRODUCER: 0,
      EVENT: 0,
      LEGAL: 0,
      DESTINATION: 0,
    };

    for (const doc of combinedDocs) {
      const t = typeof doc.type === 'string' ? doc.type : '';
      if (t in facets) {
        facets[t] = (facets[t] ?? 0) + 1;
      }
    }

    const totalItems = combinedDocs.length;
    const startIdx = (page - 1) * pageSize;
    const pagedDocs = combinedDocs.slice(startIdx, startIdx + pageSize).map((doc) => ({
      id: doc.refId,
      type: doc.type,
      collection: doc.refCollection,
      title: doc.title,
      excerpt: doc.excerpt || '',
      path: doc.path,
      coverImage: doc.coverImage || null,
      provinceId: doc.provinceId || null,
      publishedAt: doc.publishedAt || null,
    }));

    return Response.json({
      items: pagedDocs,
      totalItems,
      page,
      pageSize,
      facets,
    });
  },
};
