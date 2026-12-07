import type { Endpoint, Where } from 'payload';
import { extractRequestIp } from '../hooks/writeAudit';
import { normalize } from '../lib/normalize';
import { checkSearchRateLimit } from './search';

export const suggestEndpoint: Endpoint = {
  path: '/public/search/suggest',
  method: 'get',
  handler: async (req) => {
    const ip = extractRequestIp(req);
    if (!checkSearchRateLimit(ip)) {
      return Response.json(
        { error: 'Tần suất tìm kiếm vượt quá giới hạn (60 lần/phút).' },
        { status: 429 },
      );
    }

    const url = new URL(req.url || 'http://localhost');
    const rawQ = url.searchParams.get('q') || '';
    const qNorm = normalize(rawQ);

    if (qNorm.length < 2) {
      return Response.json({ items: [] });
    }

    const words = qNorm.split(/\s+/).filter(Boolean);
    const where: Where = {
      and: words.map((w) => ({
        titleNorm: { contains: w },
      })),
    };

    const results = await req.payload.find({
      collection: 'search-index',
      where,
      sort: '-publishedAt',
      limit: 5,
      depth: 0,
      overrideAccess: true,
    });

    const items = results.docs.map((doc) => ({
      id: doc.refId,
      type: doc.type,
      title: doc.title,
      path: doc.path,
    }));

    return Response.json({ items });
  },
};
