import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const standaloneDir = path.join(rootDir, ".next", "standalone");
const staticSrc = path.join(rootDir, ".next", "static");
const publicSrc = path.join(rootDir, "public");
const mapJsonSrc = path.join(rootDir, "vn-34-provinces.json");

if (!fs.existsSync(standaloneDir)) {
  console.error("[OCOP Pack] Không tìm thấy thư mục .next/standalone. Hãy chạy `pnpm build` trước.");
  process.exit(1);
}

let appOutDir = standaloneDir;
if (
  !fs.existsSync(path.join(standaloneDir, "server.js")) &&
  fs.existsSync(path.join(standaloneDir, "Product", "server.js"))
) {
  appOutDir = path.join(standaloneDir, "Product");
}

console.log(`[OCOP Pack] Đang đóng gói bản triển khai gọn nhẹ tại: ${appOutDir}`);

// 1. Copy .next/static -> standalone/.next/static
const staticDest = path.join(appOutDir, ".next", "static");
if (fs.existsSync(staticSrc)) {
  fs.cpSync(staticSrc, staticDest, { recursive: true, force: true });
  console.log("  ✓ Đã gộp .next/static");
}

// 2. Copy public -> standalone/public
const publicDest = path.join(appOutDir, "public");
if (fs.existsSync(publicSrc)) {
  fs.cpSync(publicSrc, publicDest, { recursive: true, force: true });
  console.log("  ✓ Đã gộp public/");
}

// 3. Copy vn-34-provinces.json -> standalone/vn-34-provinces.json
if (fs.existsSync(mapJsonSrc)) {
  fs.copyFileSync(mapJsonSrc, path.join(appOutDir, "vn-34-provinces.json"));
  console.log("  ✓ Đã gộp vn-34-provinces.json");
}

// 4. Copy đầy đủ các file native DLL của @img/sharp-* (tránh lỗi ERR_DLOPEN_FAILED trên Windows)
const pnpmSrc = path.join(rootDir, "node_modules", ".pnpm");
const pnpmDest = path.join(appOutDir, "node_modules", ".pnpm");
if (fs.existsSync(pnpmSrc) && fs.existsSync(pnpmDest)) {
  const entries = fs.readdirSync(pnpmSrc);
  for (const entry of entries) {
    if (entry.startsWith("@img+sharp")) {
      const srcPkg = path.join(pnpmSrc, entry);
      const destPkg = path.join(pnpmDest, entry);
      fs.cpSync(srcPkg, destPkg, { recursive: true, force: true });
      console.log(`  ✓ Đã gộp thư viện native ${entry}`);
    }
  }
}

console.log("\n✅ Hoàn tất đóng gói Standalone!");
console.log(`👉 Thư mục đem đi deploy: ${standaloneDir}`);
console.log(`👉 Lệnh chạy trên Server (cổng 3000 để Nginx trỏ vào): PORT=3000 node server.js`);
