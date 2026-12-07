import net from "node:net";

export interface PayloadLocalClient {
  findGlobal: <T = unknown>(args: {
    slug: string;
    locale?: string;
    overrideAccess?: boolean;
    depth?: number;
  }) => Promise<T>;
  find: <T = unknown>(args: {
    collection: string;
    where?: Record<string, unknown>;
    locale?: string;
    overrideAccess?: boolean;
    depth?: number;
    sort?: string | string[];
    page?: number;
    limit?: number;
    select?: Record<string, boolean>;
  }) => Promise<{
    docs: T[];
    totalDocs?: number;
    totalPages?: number;
    page?: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  }>;
  create?: <T = unknown>(args: {
    collection: string;
    data: Record<string, unknown>;
    overrideAccess?: boolean;
  }) => Promise<T>;
}

let cachedPayload: PayloadLocalClient | null = null;
let pendingInit: Promise<PayloadLocalClient | null> | null = null;

function isDatabaseReachable(timeoutMs = 250): Promise<boolean> {
  return new Promise((resolve) => {
    let host = "127.0.0.1";
    let port = 5432;

    const uri = process.env.DATABASE_URI;
    if (uri) {
      try {
        const parsed = new URL(uri);
        if (parsed.hostname) host = parsed.hostname;
        if (parsed.port) port = Number(parsed.port) || 5432;
      } catch {
        // Use default 127.0.0.1:5432
      }
    }

    const socket = new net.Socket();
    let settled = false;

    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(ok);
    };

    socket.setTimeout(timeoutMs);
    socket.once("connect", () => done(true));
    socket.once("timeout", () => done(false));
    socket.once("error", () => done(false));

    socket.connect(port, host);
  });
}

export async function getPayloadClient(): Promise<PayloadLocalClient | null> {
  if (cachedPayload) return cachedPayload;
  if (pendingInit) return pendingInit;

  pendingInit = (async () => {
    try {
      const reachable = await isDatabaseReachable();
      if (!reachable) {
        return null;
      }

      const { getPayload } = await import("payload");
      const configModule = await import("@payload-config");
      const config = configModule.default;
      cachedPayload = (await getPayload({
        config,
      })) as unknown as PayloadLocalClient;
      return cachedPayload;
    } catch {
      return null;
    } finally {
      pendingInit = null;
    }
  })();

  return pendingInit;
}
