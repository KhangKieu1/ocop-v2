# TÀI LIỆU ĐẶC TẢ KỸ THUẬT & TRẠNG THÁI TRIỂN KHAI PHASE 2
## CỔNG THÔNG TIN ĐIỆN TỬ & TẠP CHÍ OCOP VIỆT NAM (`prod_ocop` v2.2)

- **Phiên bản tài liệu:** v2.3 (Đã tích hợp trực tiếp các hạng mục Phase 2 vào codebase)
- **Ngày cập nhật:** 2026-11-16
- **Phạm vi:** 4 Epic Tính năng Ứng dụng (Phần DevOps đã tách riêng sang `DEVOPS_BACKLOG.md`).

---

## 1. BẢNG TỔNG HỢP TRẠNG THÁI CÁC HẠNG MỤC PHASE 2

| Mã mục | Tên hạng mục tính năng | Trạng thái | File đã ghép trong Codebase |
| :--- | :--- | :--- | :--- |
| **1.1** | **Bản đồ số OCOP Việt Nam tương tác (4 cấp độ Zoom, 34 tỉnh)** | **✅ ĐÃ GHÉP VÀO WEB** | `src/components/features/destinations/map/InteractiveGisWorkspace.tsx`, `src/app/api/vn-34-provinces/route.ts` |
| **1.2** | **Ma trận Tiêu chuẩn Quốc tế & Tự chấm điểm Sẵn sàng Xuất khẩu (`Ready Score %`)** | **✅ ĐÃ GHÉP VÀO WEB** | `src/components/features/integration/StandardsMatrixClient.tsx` |
| **1.3** | **Xem nhanh Văn bản Chính sách (Modal PDF/Văn bản) & Bộ lọc Năm / Cơ quan ban hành** | **✅ ĐÃ GHÉP VÀO WEB** | `src/components/ui/LegalDocPreviewModalClient.tsx`, `src/components/ui/LegalDocRow.tsx`, `src/components/features/news/PolicyView.tsx`, `src/lib/data/legal-docs.ts` |
| **2.1** | **Định dạng bài eMagazine Longform (Ảnh bìa Toàn màn hình `Full-bleed Cover` + `Sticky TOC`)** | **✅ ĐÃ GHÉP VÀO WEB** | `src/components/ui/EmagazineViewClient.tsx`, `src/collections/Articles.ts` (`coverStyle`), `StoryDetailView.tsx`, `NewsDetailView.tsx`, `IntegrationDetailView.tsx` |
| **3.1** | **Mở khóa toàn bộ 28 tuyến đường Tiếng Anh (`/en/*`)** | **✅ ĐÃ GHÉP VÀO WEB** | Toàn bộ `src/app/(frontend)/[locale]/**/page.tsx` + `Header.tsx` |
| **4.1** | **Form Gửi bài & Tab Tra cứu trạng thái hồ sơ qua Mã `Tracking Code`** | **✅ ĐÃ CÓ SẴN TRÊN WEB** | `src/components/features/submissions/SubmissionPageView.tsx`, `TrackingFormClient.tsx`, `src/endpoints/track.ts` |
| **4.2** | **Tự động chuyển đổi Hồ sơ sang Bản nháp Bài viết / Sản phẩm khi duyệt (`APPROVED`)** | **✅ ĐÃ CÓ SẴN TRÊN WEB** | `src/hooks/submissionWorkflow.ts` (`submissionAfterChangeWorkflow`) |
| **4.3** | **Tìm kiếm Toàn văn Tiếng Việt không dấu (`search-index` normalized)** | **✅ ĐÃ CÓ SẴN TRÊN WEB** | `src/hooks/syncSearchIndex.ts`, `src/endpoints/search.ts` |

---

## 2. HƯỚNG DẪN CHI TIẾT ĐỂ GHÉP BẢN ĐỒ SỐ (MỤC 1.1) CỦA DEV GỬI SANG

Khi ghép component Bản đồ số từ đội Dev gửi sang vào dự án `D:\Ivy\OCOP\Product`, cần đảm bảo 4 điểm kết nối sau:

1. **Vị trí đặt file Component:**
   - Đặt tại: `src/components/features/destinations/map/VietnamInteractiveMapClient.tsx` (hoặc cập nhật trực tiếp vào `InteractiveGisWorkspace.tsx` đang có tại `/vi/diem-den-du-lich/ban-do-ocop-viet-nam`).
2. **Chuẩn hóa mã `slug` Tỉnh/Thành phố:**
   - Khi người dùng click chọn một tỉnh trên bản đồ SVG, sự kiện điều hướng hoặc lọc cần truyền `slug` khớp với 34 tỉnh/thành trong bảng `provinces` (ví dụ: `ha-noi`, `hai-phong`, `quang-ninh`, `tp-ho-chi-minh`...) tới URL `/vi/san-pham-ocop?province=<slug>`.
3. **Đồng bộ Bảng màu Editorial:**
   - Màu nền bản đồ: `#f3eee3` (`bg-surface-container-low`) hoặc `#012d1d` (`bg-primary`).
   - Màu tỉnh thành khi rê chuột (`hover`) hoặc đang chọn (`active`): `#c89b3c` (`--color-accent`).
4. **Đảm bảo đầy đủ chủ quyền biển đảo:**
   - File SVG bắt buộc hiển thị rõ nhãn và cụm đảo **Quần đảo Hoàng Sa** và **Quần đảo Trường Sa**.
