import React from 'react';
import Link from 'next/link';
import type { Payload } from 'payload';

interface OcopDashboardBannerProps {
  payload?: Payload;
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string | null;
  } | null;
}

/**
 * Banner điều hành tổng quan & bản đồ ánh xạ 5 mục Website trên Dashboard Payload CMS
 * (Thiết kế tối ưu cho đội ngũ biên tập viên 45 - 50+ tuổi: chữ to, phân tách rõ ràng từng mục và mục con).
 */
export async function OcopDashboardBanner({
  payload,
  user,
}: OcopDashboardBannerProps) {
  let newsCount = 0;
  let integrationCount = 0;
  let storyCount = 0;
  let productsCount = 0;
  let destinationsCount = 0;

  if (payload) {
    const [newsRes, intRes, storyRes, prodRes, destRes] = await Promise.allSettled([
      payload.count({
        collection: 'articles',
        where: { kind: { equals: 'NEWS' } },
        overrideAccess: true,
      }),
      payload.count({
        collection: 'articles',
        where: { kind: { equals: 'INTEGRATION' } },
        overrideAccess: true,
      }),
      payload.count({
        collection: 'articles',
        where: { kind: { equals: 'STORY' } },
        overrideAccess: true,
      }),
      payload.count({ collection: 'products', overrideAccess: true }),
      payload.count({ collection: 'destinations', overrideAccess: true }),
    ]);

    if (newsRes.status === 'fulfilled') newsCount = newsRes.value.totalDocs;
    if (intRes.status === 'fulfilled') integrationCount = intRes.value.totalDocs;
    if (storyRes.status === 'fulfilled') storyCount = storyRes.value.totalDocs;
    if (prodRes.status === 'fulfilled') productsCount = prodRes.value.totalDocs;
    if (destRes.status === 'fulfilled') destinationsCount = destRes.value.totalDocs;
  }

  const displayName = user?.name || user?.email || 'Biên tập viên';

  const stats = [
    {
      label: '1. Tin tức & Sự kiện',
      value: newsCount,
      hint: 'Bấm để xem bài Tin tức đã đăng',
      href: '/admin/collections/articles?where[or][0][and][0][kind][equals]=NEWS',
      tone: 'emerald',
    },
    {
      label: '2. OCOP Hội nhập',
      value: integrationCount,
      hint: 'Bấm để xem bài Hội nhập đã đăng',
      href: '/admin/collections/articles?where[or][0][and][0][kind][equals]=INTEGRATION',
      tone: 'forest',
    },
    {
      label: '3. Sản phẩm OCOP',
      value: productsCount,
      hint: 'Bấm để xem Sản phẩm 3 - 5 sao',
      href: '/admin/collections/products',
      tone: 'gold',
    },
    {
      label: '4. Câu chuyện & 5. Điểm đến',
      value: storyCount + destinationsCount,
      hint: `${storyCount} Câu chuyện • ${destinationsCount} Điểm đến`,
      href: '/admin/collections/articles?where[or][0][and][0][kind][equals]=STORY',
      tone: 'terracotta',
    },
  ];

  const webMenuMapping = [
    {
      number: 'MỤC 1 TRÊN THANH MENU WEB',
      webTitle: '1. Tin tức & Sự kiện',
      webSubs: 'Gồm đúng 4 mục con: Tin tức chung • Chính sách và cơ chế OCOP • Xúc tiến thương mại • OCOP địa phương',
      instruction:
        'Bấm nút màu xanh bên dưới để vào thẳng trang đăng bài Tin tức & Sự kiện (màn hình sẽ chỉ hiện đúng 4 mục con này để chọn, không bị lẫn mục khác).',
      links: [
        {
          label: '+ ĐĂNG BÀI TIN TỨC & SỰ KIỆN (4 mục con)',
          href: '/admin/collections/articles/create?preset=NEWS',
          primary: true,
        },
        {
          label: '1. Tin tức chung',
          href: '/admin/collections/articles/create?preset=NEWS&topic=GENERAL',
          primary: false,
        },
        {
          label: '2. Chính sách & cơ chế OCOP',
          href: '/admin/collections/articles/create?preset=NEWS&topic=POLICY',
          primary: false,
        },
        {
          label: '3. Xúc tiến thương mại',
          href: '/admin/collections/articles/create?preset=NEWS&topic=TRADE_PROMOTION',
          primary: false,
        },
        {
          label: '4. OCOP địa phương',
          href: '/admin/collections/articles/create?preset=NEWS&topic=LOCAL_OCOP',
          primary: false,
        },
        {
          label: '📄 + Đăng Văn bản Pháp quy (PDF)',
          href: '/admin/collections/legal-documents/create',
          primary: false,
        },
        {
          label: '📅 + Đăng Lịch Sự kiện / Hội chợ',
          href: '/admin/collections/events/create',
          primary: false,
        },
      ],
    },
    {
      number: 'MỤC 2 TRÊN THANH MENU WEB',
      webTitle: '2. OCOP Hội nhập',
      webSubs:
        'Gồm đúng 4 mục con: Tổng quan hội nhập • Xuất khẩu và thị trường quốc tế • Tiêu chuẩn và chứng nhận quốc tế • Chuyển đổi số OCOP',
      instruction:
        'Bấm nút màu xanh bên dưới để vào thẳng trang đăng bài OCOP Hội nhập (màn hình sẽ chỉ hiện đúng 4 mục con của Hội nhập).',
      links: [
        {
          label: '+ ĐĂNG BÀI OCOP HỘI NHẬP (4 mục con)',
          href: '/admin/collections/articles/create?preset=INTEGRATION',
          primary: true,
        },
        {
          label: '1. Tổng quan hội nhập',
          href: '/admin/collections/articles/create?preset=INTEGRATION&topic=OVERVIEW',
          primary: false,
        },
        {
          label: '2. Xuất khẩu & thị trường quốc tế',
          href: '/admin/collections/articles/create?preset=INTEGRATION&topic=EXPORT_MARKET',
          primary: false,
        },
        {
          label: '3. Tiêu chuẩn & chứng nhận quốc tế',
          href: '/admin/collections/articles/create?preset=INTEGRATION&topic=STANDARDS',
          primary: false,
        },
        {
          label: '4. Chuyển đổi số OCOP',
          href: '/admin/collections/articles/create?preset=INTEGRATION&topic=DIGITAL',
          primary: false,
        },
      ],
    },
    {
      number: 'MỤC 3 TRÊN THANH MENU WEB',
      webTitle: '3. Sản phẩm OCOP',
      webSubs:
        'Gồm 3 ngành hàng (Nông sản và thực phẩm • Dược liệu và sản phẩm sức khỏe • Thủ công mỹ nghệ) & Sản phẩm theo sao (3 - 4 - 5 sao)',
      instruction:
        'Nếu là đơn vị sản xuất mới chưa có trong danh sách thì bấm "+ Thêm Chủ thể sản xuất" trước, sau đó bấm "+ ĐĂNG SẢN PHẨM OCOP MỚI".',
      links: [
        {
          label: '+ ĐĂNG SẢN PHẨM OCOP MỚI',
          href: '/admin/collections/products/create',
          primary: true,
        },
        {
          label: '+ Thêm Chủ thể sản xuất (HTX / Doanh nghiệp)',
          href: '/admin/collections/producers/create',
          primary: false,
        },
        {
          label: 'Xem danh sách Sản phẩm đã đăng',
          href: '/admin/collections/products',
          primary: false,
        },
      ],
    },
    {
      number: 'MỤC 4 TRÊN THANH MENU WEB',
      webTitle: '4. Câu chuyện OCOP',
      webSubs:
        'Gồm đúng 3 mục con: Văn hóa tinh hoa bản địa • Phóng sự đa phương tiện • Hành trình chủ thể OCOP',
      instruction:
        'Bấm nút màu xanh bên dưới để vào thẳng trang đăng Câu chuyện OCOP (màn hình sẽ chỉ hiện đúng 3 mục con của Câu chuyện OCOP).',
      links: [
        {
          label: '+ ĐĂNG CÂU CHUYỆN OCOP (3 mục con)',
          href: '/admin/collections/articles/create?preset=STORY',
          primary: true,
        },
        {
          label: '1. Văn hóa tinh hoa bản địa',
          href: '/admin/collections/articles/create?preset=STORY&topic=CULTURE',
          primary: false,
        },
        {
          label: '2. Phóng sự đa phương tiện',
          href: '/admin/collections/articles/create?preset=STORY&topic=REPORTAGE',
          primary: false,
        },
        {
          label: '3. Hành trình chủ thể OCOP',
          href: '/admin/collections/articles/create?preset=STORY&topic=JOURNEY',
          primary: false,
        },
      ],
    },
    {
      number: 'MỤC 5 TRÊN THANH MENU WEB',
      webTitle: '5. Điểm đến du lịch',
      webSubs:
        'Gồm 3 mục con: Du lịch sinh thái trải nghiệm OCOP • Làng nghề truyền thống • Bản đồ GIS OCOP 34 Tỉnh/Thành',
      instruction:
        'Bấm nút bên dưới để thêm Điểm du lịch sinh thái hoặc Làng nghề truyền thống mới lên Website.',
      links: [
        {
          label: '+ ĐĂNG ĐIỂM ĐẾN / LÀNG NGHỀ MỚI',
          href: '/admin/collections/destinations/create',
          primary: true,
        },
        {
          label: 'Xem danh sách Điểm đến đã đăng',
          href: '/admin/collections/destinations',
          primary: false,
        },
      ],
    },
  ];

  return (
    <div className="ocop-dash-wrapper">
      <section className="ocop-dash-hero" aria-label="Bảng điều hành nhanh OCOP Việt Nam">
        <div className="ocop-dash-hero__glow" aria-hidden="true" />
        <div className="ocop-dash-hero__inner">
          <div className="ocop-dash-hero__header">
            <div className="ocop-dash-hero__copy">
              <div className="ocop-dash-hero__eyebrow">
                <span className="ocop-dash-hero__eyebrow-dot" />
                <span>HỆ THỐNG ĐĂNG BÀI ĐƠN GIẢN • ĐỒNG BỘ 100% VỚI 5 MỤC TRÊN WEBSITE</span>
              </div>
              <h1 className="ocop-dash-hero__title">Xin chào, {displayName}</h1>
              <p className="ocop-dash-hero__subtitle">
                Muốn đăng bài vào mục nào trên Website, chỉ cần bấm đúng vào mục đó ở bên dưới (hoặc ở cột trái). Trong trang soạn bài đã được lọc sẵn các mục con của riêng phần đó và có hộp xác nhận vị trí hiển thị rõ ràng.
              </p>
            </div>

            <div className="ocop-dash-hero__actions">
              <Link href="/admin/globals/home" className="ocop-dash-btn ocop-dash-btn--accent">
                Sửa khẩu hiệu &amp; số liệu Trang chủ
              </Link>
              <a
                href="/vi"
                target="_blank"
                rel="noopener noreferrer"
                className="ocop-dash-btn ocop-dash-btn--ghost"
              >
                Mở xem Website (/vi) ↗
              </a>
            </div>
          </div>

          <div className="ocop-dash-stats">
            {stats.map((stat) => (
              <Link
                key={stat.href}
                href={stat.href}
                className={`ocop-dash-stat ocop-dash-stat--${stat.tone}`}
              >
                <div className="ocop-dash-stat__top">
                  <span className="ocop-dash-stat__label">{stat.label}</span>
                  <span className="ocop-dash-stat__arrow" aria-hidden="true">
                    →
                  </span>
                </div>
                <div className="ocop-dash-stat__value">{stat.value}</div>
                <div className="ocop-dash-stat__hint">{stat.hint}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ocop-web-map" aria-label="Bản đồ đăng bài theo 5 mục thanh menu Website">
        <div className="ocop-web-map__head">
          <div>
            <h2 className="ocop-web-map__heading">
              Bấm chọn mục cần đăng bài (Tương ứng 5 mục trên thanh Menu Website)
            </h2>
            <p className="ocop-web-map__subheading">
              Quy trình 3 bước: (1) Bấm vào mục muốn đăng bên dưới ➔ (2) Chọn mục con, điền Tiêu đề, Ảnh, Nội dung ➔ (3) Bấm nút màu xanh &ldquo;Publish changes&rdquo; ở góc trên bên phải.
            </p>
          </div>
        </div>

        <div className="ocop-web-map__grid">
          {webMenuMapping.map((item) => (
            <div key={item.number} className="ocop-web-map__card">
              <div className="ocop-web-map__card-top">
                <span className="ocop-web-map__num">{item.number}</span>
                <h3 className="ocop-web-map__title">{item.webTitle}</h3>
                <div className="ocop-web-map__subs">{item.webSubs}</div>
              </div>
              <p className="ocop-web-map__desc">{item.instruction}</p>
              <div className="ocop-web-map__links">
                {item.links.map((l) => (
                  <Link
                    key={`${item.number}-${l.href}-${l.label}`}
                    href={l.href}
                    className={`ocop-web-map__btn ${
                      l.primary ? 'ocop-web-map__btn--primary' : 'ocop-web-map__btn--secondary'
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default OcopDashboardBanner;
