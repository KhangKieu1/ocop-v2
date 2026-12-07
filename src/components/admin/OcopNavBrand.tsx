import React from 'react';
import Link from 'next/link';

/**
 * Thẻ nhận diện thương hiệu & Menu nhanh 5 mục Website ở đầu sidebar CMS (dành cho biên tập viên 45-50+).
 */
export function OcopNavBrand() {
  const quickSections = [
    {
      num: '1',
      title: 'Tin tức & Sự kiện',
      sub: '4 mục con',
      createHref: '/admin/collections/articles/create?preset=NEWS',
      listHref: '/admin/collections/articles?where[or][0][and][0][kind][equals]=NEWS',
    },
    {
      num: '2',
      title: 'OCOP Hội nhập',
      sub: '4 mục con',
      createHref: '/admin/collections/articles/create?preset=INTEGRATION',
      listHref: '/admin/collections/articles?where[or][0][and][0][kind][equals]=INTEGRATION',
    },
    {
      num: '3',
      title: 'Sản phẩm OCOP',
      sub: '3 ngành & Sao',
      createHref: '/admin/collections/products/create',
      listHref: '/admin/collections/products',
    },
    {
      num: '4',
      title: 'Câu chuyện OCOP',
      sub: '3 mục con',
      createHref: '/admin/collections/articles/create?preset=STORY',
      listHref: '/admin/collections/articles?where[or][0][and][0][kind][equals]=STORY',
    },
    {
      num: '5',
      title: 'Điểm đến du lịch',
      sub: 'Sinh thái & Làng nghề',
      createHref: '/admin/collections/destinations/create',
      listHref: '/admin/collections/destinations',
    },
  ];

  return (
    <div className="ocop-nav-brand">
      <div className="ocop-nav-brand__top">
        <div className="ocop-nav-brand__mark">
          <span className="ocop-nav-brand__pulse" />
          <span className="ocop-nav-brand__title">OCOP Việt Nam</span>
        </div>
        <span className="ocop-nav-brand__chip">34 Tỉnh</span>
      </div>

      <Link href="/vi" target="_blank" rel="noopener noreferrer" className="ocop-nav-brand__home">
        <span>🌐 Mở trang Website (/vi)</span>
        <span aria-hidden="true">↗</span>
      </Link>

      <div className="ocop-nav-quick">
        <div className="ocop-nav-quick__heading">ĐĂNG BÀI THEO 5 MỤC TRÊN WEB</div>
        <ul className="ocop-nav-quick__list">
          {quickSections.map((sec) => (
            <li key={sec.num} className="ocop-nav-quick__item">
              <Link href={sec.createHref} className="ocop-nav-quick__create">
                <span className="ocop-nav-quick__num">{sec.num}</span>
                <span className="ocop-nav-quick__text">
                  <strong>{sec.title}</strong>
                  <small>+ Đăng mới ({sec.sub})</small>
                </span>
              </Link>
              <Link
                href={sec.listHref}
                className="ocop-nav-quick__list-link"
                title={`Xem danh sách đã đăng của mục ${sec.title}`}
              >
                DS
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default OcopNavBrand;
