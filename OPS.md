# TÀI LIỆU VẬN HÀNH & KIẾN TRÚC DỊCH VỤ (`OPS.md`)
**Cập nhật lần cuối:** 2026-11-26
**Dịch vụ:** `prod_ocop` — Cổng thông tin điện tử & Tạp chí OCOP Việt Nam (Chuẩn 34 Tỉnh/Thành phố)
**Thư mục mã nguồn chính:** `D:\Ivy\OCOP\Product`

---

## 1. Thông tin Môi trường, Lệnh vận hành & Mở Tunnel báo cáo

- **Stack kỹ thuật:** Next.js 16.4.6 (App Router, `output: 'standalone'`) + Payload CMS 3.88.x + PostgreSQL (`@payloadcms/db-postgres`, container `ocop_postgres`) + TypeScript + Tailwind CSS v4.
- **Kết nối DB mặc định (`src/payload.config.ts`):** `DATABASE_URI` hoặc `postgresql://postgres:postgres@localhost:5432/ocop`.
- **URL cục bộ:**
  - Website công khai: `http://localhost:3000/vi`
  - Quản trị CMS: `http://localhost:3000/admin`
- **Tự động khởi động Docker & PostgreSQL (`src/scripts/start-dev.mjs`):**
  - Cả 3 lệnh `pnpm dev`, `pnpm build`, `pnpm start` trong `package.json` đều đã gắn `node src/scripts/start-dev.mjs` ở đầu: tự động bật Docker Desktop trên Windows (chờ tối đa 60s), chạy `docker compose up -d` và kiểm tra `pg_isready` cổng `5432` trước khi khởi chạy ứng dụng.
- **Các lệnh vận hành chuẩn (chạy tại `D:\Ivy\OCOP\Product`):**
  - Chạy môi trường phát triển: `cd D:\Ivy\OCOP\Product; pnpm dev`
  - Kiểm tra kiểu TypeScript: `cd D:\Ivy\OCOP\Product; pnpm type-check`
  - Build & chạy bản Production Standalone: `cd D:\Ivy\OCOP\Product; pnpm build; pnpm start`
  - Nạp dữ liệu mẫu ban đầu: `cd D:\Ivy\OCOP\Product; pnpm seed`
  - Đặt lại mật khẩu Admin CMS (`admin@ocopvietnam.vn`, yêu cầu `>= 12` ký tự):
    `$env:NEW_CMS_PASS='<mat_khau_12_ky_tu_tro_len>'; pnpm exec tsx src/scripts/reset-admin.ts`
- **Quy trình mở Cloudflare Tunnel cho đội Content & Báo cáo (cả Web `/vi` và CMS `/admin`):**
  1. **Cửa sổ PowerShell 1 (Server):** Chạy `cd D:\Ivy\OCOP\Product; pnpm build; pnpm start` *(Dùng bản `start` standalone để không bị lỗi HMR WebSocket `Unauthorized` như `pnpm dev`; `next.config.mjs` đã mở `serverActions.allowedOrigins` cho `*.trycloudflare.com`)*.
  2. **Cửa sổ PowerShell 2 (Tunnel):** Chạy `cloudflared tunnel --url http://127.0.0.1:3000 --protocol http2 --no-autoupdate`.
  3. **Lưu ý giữ link & tránh lỗi HTTP 429:** Khi cần sửa code và build lại, chỉ bấm `Ctrl + C` ở **Cửa sổ 1** để chạy lại `pnpm build; pnpm start`, **giữ nguyên Cửa sổ 2** để giữ nguyên tên miền `.trycloudflare.com` và tránh giới hạn cấp phát `status 429` của Cloudflare.
- **Lưu ý tương thích Node.js `v26.x` & Payload Admin Components:**
  - Trên Node `v26.x`, lệnh CLI `pnpm payload generate:importmap` gặp lỗi `TypeError: Illegal constructor` từ `undici@7.30.1`. Khi thêm hoặc đổi tên custom Admin Component, cập nhật trực tiếp file `src/app/(payload)/admin/importMap.js`.
  - `@payloadcms/ui` không khai báo trực tiếp ở root `package.json` (pnpm strict mode) → các file trong `src/components/admin/*` chỉ import từ `'react'`, `'next/link'`, `'next/navigation'` hoặc `'payload'`.

---

## 2. Bản đồ Dữ liệu Backend / DB & Quy chuẩn Nghiệp vụ

Toàn bộ dữ liệu trên giao diện được quản lý động qua **Payload CMS (PostgreSQL)** thông qua tầng truy vấn `src/lib/data/*` (có dữ liệu dự phòng `fallback` an toàn):

| Thực thể / Dữ liệu | Collection / Global | File Schema CMS | File truy vấn (`src/lib/data/*`) | Quy chuẩn & Ghi chú vận hành |
| :--- | :--- | :--- | :--- | :--- |
| **Bài viết** (`NEWS`, `INTEGRATION`, `STORY`) | Collection `articles` | `src/collections/Articles.ts` | `src/lib/data/articles.ts` | Phân loại 2 cấp tự động đồng bộ qua `validateKindTopic.ts`: `NEWS` (4 mục con), `INTEGRATION` (4 mục con + `marketCode`), `STORY` (3 mục con). Hỗ trợ nhúng video HTTPS YouTube/Vimeo (`videoUrl` & `EmbedVideoBlock`). |
| **Sản phẩm OCOP** (3–5 sao) | Collection `products` | `src/collections/Products.ts` | `src/lib/data/products.ts` | 3 nhóm ngành chính (`NONG_SAN_THUC_PHAM`, `DUOC_LIEU_SUC_KHOE`, `THU_CONG_MY_NGHE`). **Quy chuẩn cấp công nhận mới:** 5 sao = `Cấp Quốc Gia`; **4 sao & 3 sao = `Cấp Tỉnh`** (đã bỏ `Cấp Huyện / TX` và `Cấp Tỉnh / TP`). |
| **Chủ thể OCOP** | Collection `producers` | `src/collections/Producers.ts` | `src/lib/data/producers.ts` | Quản lý đơn vị sản xuất gắn với sản phẩm (tự động kế thừa Tỉnh/Thành sang sản phẩm). Đường dẫn danh bạ riêng `/vi/chu-the-ocop` đã đóng theo quy ước. |
| **Điểm đến & Làng nghề** | Collection `destinations` | `src/collections/Destinations.ts` | `src/lib/data/destinations.ts` | Phân loại `kind`: `ECO_TOUR` (Du lịch sinh thái trải nghiệm), `CRAFT_VILLAGE` (Làng nghề truyền thống), `DESTINATION` (Điểm đến & GIS chung). |
| **Sự kiện & Hội chợ** | Collection `events` | `src/collections/Events.ts` | `src/lib/data/events.ts` | Hiển thị tại mục con Xúc tiến thương mại (`/vi/tin-tuc-su-kien/xuc-tien-thuong-mai`). |
| **Văn bản Chính sách** | Collection `legal-documents` | `src/collections/LegalDocuments.ts` | `src/lib/data/legal-docs.ts` | Bảng tra cứu văn bản có số hiệu & tệp PDF tại trang Chính sách (`/vi/tin-tuc-su-kien/chinh-sach-va-co-che`). |
| **34 Tỉnh / Thành phố** | Collection `provinces` | `src/collections/Provinces.ts` | `src/lib/data/globals.ts` (`listProvinces`) | **Chuẩn 34 đơn vị hành chính** (6 TP trực thuộc TW + 28 Tỉnh) thuộc **3 vùng miền** (`BAC`: Miền Bắc, `TRUNG`: Miền Trung, `NAM`: Miền Nam). Khi ra bộ lọc Frontend, hàm `formatProvinceShortName` (`src/lib/province-utils.ts`) tự cắt bỏ tiền tố `Tỉnh` / `Thành phố` (chỉ giữ tên riêng: `Hà Nội`, `Phú Thọ`, `Hồ Chí Minh`...). |
| **Kho Ảnh & Tài liệu** | Collection `media` | `src/collections/Media.ts` | `src/lib/media-loader.ts` | Kiểm tra magic-bytes (`fileValidation.ts`), nhận `jpg`, `png`, `webp`, `pdf` tối đa 20 MB. |
| **Tiếp nhận Hồ sơ ngoài** | Collection `submissions` | `src/collections/Submissions.ts` | Endpoint `/api/public/submissions` | Tiếp nhận bài/hồ sơ gửi từ `/vi/gui-bai-ho-so-ocop`. Các bảng phụ trợ `submission-files`, `redirects`, `audit-logs`, `tags` đặt `admin.hidden: true` để giữ gọn menu CMS. |
| **Cấu hình Trang chủ** | Global `home` | `src/globals/Home.ts` | `src/lib/data/globals.ts` (`getHome`) | Quản lý các khối trên `/vi` (`hero`, `quickLinks`, `kpiStats`, `featuredNews`, `featuredProducts`, `featuredStories`, `featuredDestinations`, `integrationPillars`, `ctaBanner`). |
| **Cài đặt Chung & Banner QC** | Global `site-settings` | `src/globals/SiteSettings.ts` | `src/lib/data/globals.ts` (`getSiteSettings`) | Quản lý thông tin liên hệ Footer, thông báo đầu trang và **nhóm `adBanners` (4 vị trí cho thuê Banner quảng cáo bằng ảnh thuần, không link)**: `topBanner` (PC + `mobileImage`), `bottomBanner` (PC + `mobileImage`), `leftBanner`, `rightBanner`. |

### Cơ chế Tự động Xóa Cache (ISR Revalidation)
- **File hook:** `src/hooks/revalidate.ts` (`revalidateOnChange`, `revalidateOnDelete`, `revalidateGlobalOnChange`).
- Khi biên tập viên bấm **Publish changes / Save** trong `/admin`, hệ thống tự động xóa cache tag & path tương ứng để trang `/vi` cập nhật tức thì.

---

## 3. Bản đồ Giao diện Frontend, Bố cục Banner & Tối ưu Mobile

### 3.1. Bố cục Tổng thể & Hệ thống 4 Vị trí Banner cho thuê (`layout.tsx` & `PortalAdBanners.tsx`)
- **File khung toàn cục:** `src/app/(frontend)/[locale]/layout.tsx` và `src/components/layout/PortalAdBanners.tsx`.
- **Thiết kế trên Desktop (`>= 1280px`):**
  - `Header` và `Footer` trải rộng toàn màn hình.
  - `HorizontalAdBanner` (`top` ngay dưới Header, `bottom` ngay trước Footer): kích thước chuẩn `1280 × 100px`, chỉ hiển thị ảnh thuần (không gắn link).
  - Phần thân trang sử dụng bố cục 3 cột tràn `100%` bề rộng: 2 **Sticky Skyscraper** (`SideRailBanner` trái & phải, `180 × 600px`, `sticky top-[62px]`) đẩy sát 2 mép màn hình, nhường tối đa không gian cho khung `<main>` ở giữa (`max-w-[1440px]`).
- **Thiết kế trên Mobile (`< 640px` / `< 1280px`):**
  - Cấu hình chuẩn `export const viewport` (`device-width, initialScale: 1`), khóa chống tràn ngang toàn cục `overflow-x: clip` và cỡ chữ tiêu đề tự co giãn `clamp(...)` trong `src/app/(frontend)/globals.css`.
  - Tự ẩn 2 Banner dọc hai bên trên `< 1280px`; 2 Banner ngang Trên/Dưới trên `< 640px` chuyển sang khung **Mobile Banner gọn nhẹ (`360 × 80px`, cao `64–68px`)**, ưu tiên hiển thị `mobileImage` nếu được tải lên trong CMS.
  - Trên Trang chủ: Đã gỡ toàn bộ các dòng chữ nhỏ màu đỏ (`eyebrow`) trên đầu các tiêu đề khối; khối `QuickLinksSection` và `KpiStatsSection` hiển thị lưới `2×2` cân đối ngay trong 1 màn hình điện thoại; 2 nút CTA ở `HeroSection` và `CtaBannerSection` dàn đều `100%` chiều rộng trên mobile.

### 3.2. Điều hướng Header & Các View Chuyên mục Chính
- **Header (`src/components/layout/Header.tsx` & `src/components/ui/BrandLogo.tsx`):**
  - Trên Mobile: Logo thu gọn (`21px`), nút Tìm kiếm thu thành nút kính lúp tròn (`36×36px`) để tổng chiều rộng Header vừa khít cả màn hình nhỏ `360px` không bị tràn ngang.
  - Trên Desktop: Dropdown menu điều khiển bằng React state (`openDesktopHref`), **tự động đóng ngay lập tức** khi bấm vào bất kỳ mục cha/mục con nào hoặc khi chuyển trang (`useEffect([pathname])`).
- **Bộ lọc dùng chung (`src/components/ui/UrlFilterBarClient.tsx` & `CustomSelect.tsx`):**
  - Mọi trường lọc `province` trên tất cả các chuyên mục (**Sản phẩm OCOP**, **OCOP Hội nhập**, **Điểm đến du lịch**, **Tin tức & Sự kiện** và toàn bộ trang con) đều hiển thị tên riêng ngắn gọn qua `formatProvinceShortName` và hỗ trợ tìm nhanh tiếng Việt không dấu.
- **Bản đồ số GIS 34 Tỉnh/Thành (`src/components/features/destinations/map/`):**
  - `GisMetricsSection.tsx`, `InteractiveGisWorkspace.tsx`, `RepresentativeProvincesGrid.tsx`: Đồng bộ chỉ số `34 / 34` tỉnh/thành, khóa vùng kéo trong lãnh thổ Việt Nam (`maxBounds`), 4 mức zoom (`5.5` → `12.5`), ánh xạ đầy đủ thông tin sáp nhập 34 tỉnh/thành (`ADMIN_UNIT_INFO` & `LEGACY_PROVINCE_SLUG_MAP`), hiển thị 2 quần đảo Hoàng Sa & Trường Sa. Trên mobile bản đồ tự thu gọn về `52vh`.

---

## 4. Kiến trúc Quản trị CMS (Quy hoạch cho Đội ngũ Biên tập 45–50+ tuổi)

- **Giao diện & Bảng màu CMS:** Cấu hình tại `src/payload.config.ts` (`theme: 'light'`) và `src/app/(payload)/custom.scss` (nền kem `#f8f5ee`, xanh lục bảo `#012d1d`, vàng đồng `#c89b3c`, chữ và nhãn phóng to dễ đọc).
- **Tách riêng 5 luồng đăng bài khớp 100% với 5 mục trên thanh Menu Website:**
  - **Menu nhanh cột trái (`src/components/admin/OcopNavBrand.tsx`)** và **Bảng điều hành (`src/components/admin/OcopDashboardBanner.tsx`)** cung cấp 5 lối vào đánh số `1 → 5`:
    1. `1. Tin tức & Sự kiện` (`/admin/collections/articles/create?preset=NEWS`) — chỉ hiện đúng 4 mục con của Tin tức.
    2. `2. OCOP Hội nhập` (`/admin/collections/articles/create?preset=INTEGRATION`) — chỉ hiện đúng 4 mục con của Hội nhập.
    3. `3. Sản phẩm OCOP` (`/admin/collections/products/create`) — chọn 1 trong 3 nhóm ngành bằng thẻ nút lớn + hạng sao 3/4/5.
    4. `4. Câu chuyện OCOP` (`/admin/collections/articles/create?preset=STORY`) — chỉ hiện đúng 3 mục con của Câu chuyện.
    5. `5. Điểm đến du lịch` (`/admin/collections/destinations/create`) — chọn 1 trong 3 phân loại điểm đến/làng nghề.
- **Hộp Xác nhận Vị trí Hiển thị (`src/components/admin/OcopPlacementHelper.tsx`):**
  - Đặt ở đầu mọi biểu mẫu tạo/sửa (`Articles`, `Products`, `Destinations`, `Events`, `LegalDocuments`), hiển thị rõ bài viết sẽ xuất hiện ở **Menu nào ➔ Mục con nào** kèm nút mở trực tiếp trang đích ngoài Website để đối chiếu.
- **Tối giản biểu mẫu (`src/collections/shared/commonContentFields.ts`):**
  - Màn hình chính chỉ giữ 4–5 trường bắt buộc (`Chuyên mục con`, `Tiêu đề chính`, `Ảnh đại diện`, `Mô tả ngắn`, `Nội dung chi tiết`).
  - Toàn bộ trường kỹ thuật/mở rộng (`slug`, `seo`, `isArchived`, `videoUrl`, `authorName`, `specs`, `latitude/longitude`...) được gom vào các khối `collapsible` đóng sẵn (`initCollapsed: true`).
- **Tài liệu hướng dẫn bàn giao cho đội biên tập:** `D:\Ivy\OCOP\Product\HUONG_DAN_SU_DUNG_CMS.txt`.
