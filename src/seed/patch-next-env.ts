import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// Vá lỗi tương thích CJS/ESM của @next/env (nằm trong pnpm store của payload/next)
const currentFile =
  typeof __filename !== 'undefined' ? __filename : fileURLToPath(import.meta.url);
const rootReq = createRequire(currentFile);

for (const hostPkg of ['payload', 'next']) {
  try {
    const hostEntry = rootReq.resolve(hostPkg);
    const hostReq = createRequire(hostEntry);
    const cjsNextEnv = hostReq('@next/env') as Record<string, unknown>;
    if (cjsNextEnv && !cjsNextEnv.default) {
      cjsNextEnv.default = cjsNextEnv;
    }
  } catch {
    // Bỏ qua nếu không tìm thấy từ gói này
  }
}
