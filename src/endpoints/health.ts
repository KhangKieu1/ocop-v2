import type { Endpoint } from 'payload';

export const healthEndpoint: Endpoint = {
  path: '/public/health',
  method: 'get',
  handler: async (req) => {
    try {
      // Lightweight query to verify PostgreSQL connectivity without exposing version details
      await req.payload.find({
        collection: 'provinces',
        limit: 1,
        depth: 0,
        overrideAccess: true,
      });

      return Response.json({ ok: true }, { status: 200 });
    } catch {
      return Response.json({ ok: false }, { status: 503 });
    }
  },
};
