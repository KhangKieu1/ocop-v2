"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchModalClient } from "./SearchModalClient";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface NavItem {
  label: string;
  href: string;
  children?: Array<{ label: string; href: string }>;
}

function getNavItems(locale: string): NavItem[] {
  const isEn = locale === "en";
  return [
    {
      label: isEn ? "News & Events" : "Tin tức & Sự kiện",
      href: `/${locale}/tin-tuc-su-kien`,
      children: [
        {
          label: isEn ? "OCOP Policies & Mechanisms" : "Chính sách và cơ chế OCOP",
          href: `/${locale}/tin-tuc-su-kien/chinh-sach-va-co-che`,
        },
        {
          label: isEn ? "Trade Promotion" : "Xúc tiến thương mại",
          href: `/${locale}/tin-tuc-su-kien/xuc-tien-thuong-mai`,
        },
        {
          label: isEn ? "Local OCOP" : "OCOP địa phương",
          href: `/${locale}/tin-tuc-su-kien/ocop-dia-phuong`,
        },
      ],
    },
    {
      label: isEn ? "OCOP Integration" : "OCOP Hội nhập",
      href: `/${locale}/ocop-hoi-nhap`,
      children: [
        {
          label: isEn ? "Export & Global Markets" : "Xuất khẩu và thị trường quốc tế",
          href: `/${locale}/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te`,
        },
        {
          label: isEn ? "Standards & Certifications" : "Tiêu chuẩn và chứng nhận quốc tế",
          href: `/${locale}/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te`,
        },
        {
          label: isEn ? "Digital Transformation" : "Chuyển đổi số OCOP",
          href: `/${locale}/ocop-hoi-nhap/chuyen-doi-so-ocop`,
        },
      ],
    },
    {
      label: isEn ? "OCOP Products" : "Sản phẩm OCOP",
      href: `/${locale}/san-pham-ocop`,
      children: [
        {
          label: isEn ? "Agriculture & Food" : "Nông sản và thực phẩm",
          href: `/${locale}/san-pham-ocop/nong-san-va-thuc-pham`,
        },
        {
          label: isEn ? "Medicinal Herbs & Health" : "Dược liệu và sản phẩm sức khỏe",
          href: `/${locale}/san-pham-ocop/duoc-lieu-va-san-pham-suc-khoe`,
        },
        {
          label: isEn ? "Handicrafts" : "Thủ công mỹ nghệ",
          href: `/${locale}/san-pham-ocop/thu-cong-my-nghe`,
        },
        {
          label: isEn ? "Products by Star Rating" : "Sản phẩm theo sao",
          href: `/${locale}/san-pham-ocop/san-pham-theo-sao`,
        },
      ],
    },
    {
      label: isEn ? "OCOP Stories" : "Câu chuyện OCOP",
      href: `/${locale}/cau-chuyen-ocop`,
      children: [
        {
          label: isEn ? "Indigenous Cultural Heritage" : "Văn hóa tinh hoa bản địa",
          href: `/${locale}/cau-chuyen-ocop/van-hoa-tinh-hoa-ban-dia`,
        },
        {
          label: isEn ? "Multimedia Reportages" : "Phóng sự đa phương tiện",
          href: `/${locale}/cau-chuyen-ocop/phong-su-da-phuong-tien`,
        },
        {
          label: isEn ? "Producer Journeys" : "Hành trình chủ thể OCOP",
          href: `/${locale}/cau-chuyen-ocop/hanh-trinh-chu-the-ocop`,
        },
      ],
    },
    {
      label: isEn ? "Destinations" : "Điểm đến du lịch",
      href: `/${locale}/diem-den-du-lich`,
      children: [
        {
          label: isEn ? "Eco-Tourism & Experience" : "Du lịch sinh thái trải nghiệm OCOP",
          href: `/${locale}/diem-den-du-lich/du-lich-sinh-thai-trai-nghiem-ocop`,
        },
        {
          label: isEn ? "Traditional Craft Villages" : "Làng nghề truyền thống",
          href: `/${locale}/diem-den-du-lich/lang-nghe-truyen-thong`,
        },
        {
          label: isEn ? "GIS OCOP Map" : "Bản đồ GIS OCOP",
          href: `/${locale}/diem-den-du-lich/ban-do-ocop-viet-nam`,
        },
      ],
    },
  ];
}

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDesktopHref, setOpenDesktopHref] = useState<string | null>(null);
  const pathname = usePathname();

  const locale = "vi";
  const navItems = getNavItems(locale);

  useEffect(() => {
    setOpenDesktopHref(null);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const closeDesktopDropdown = () => {
    setOpenDesktopHref(null);
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      document.activeElement.blur();
    }
  };

  const isActive = (href: string) => {
    if (href === `/${locale}`) return pathname === `/${locale}`;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 lg:static z-[1100] w-full bg-surface-container-lowest border-b border-surface-container/70">
        {/* Top bar with Logo & Actions (căn thẳng lề với thân trang) */}
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/vi"
            aria-label="Về trang chủ OCOP Việt Nam"
            className="inline-flex items-center min-w-0 shrink-0 hover:opacity-95 transition-opacity"
          >
            <BrandLogo variant="header" />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Search Trigger Button: Nút tròn gọn trên mobile, ô dài từ sm trở lên */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Tìm kiếm tư liệu OCOP"
              className="h-9 w-9 sm:h-10 sm:w-[220px] md:w-[250px] sm:px-4 sm:pl-10 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center sm:justify-start font-body-sm text-body-sm border border-surface-container/60 sm:border-transparent hover:border-outline-variant relative text-left shrink-0 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span className="material-symbols-outlined text-[20px] sm:absolute sm:left-3 sm:top-1/2 sm:-translate-y-1/2 text-on-surface-variant">
                search
              </span>
              <span className="truncate hidden sm:inline">
                Tìm kiếm tư liệu, bài viết...
              </span>
            </button>

            {/* Submit post button */}
            <Link
              href="/vi/gui-bai-ho-so-ocop"
              className="h-9 px-2.5 sm:h-10 sm:px-4 md:px-5 rounded-lg bg-secondary text-on-secondary hover:bg-on-secondary-container transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center gap-1 sm:gap-1.5 text-xs sm:text-label-md font-label-md shadow-xs shrink-0 font-semibold whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="material-symbols-outlined text-[16px] sm:text-[18px]">
                post_add
              </span>
              <span className="hidden md:inline">
                Gửi bài / Hồ sơ OCOP
              </span>
              <span className="md:hidden">
                Gửi hồ sơ
              </span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 rounded-lg flex items-center justify-center text-on-surface bg-surface-container-low/60 hover:bg-surface-container transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <span className="material-symbols-outlined text-[22px] sm:text-[24px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                {isMobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          aria-hidden={!isMobileMenuOpen}
          className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMobileMenuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-surface-container bg-surface-container-lowest px-4 py-4 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-lg">
              {navItems.map((item) => {
                const active = isActive(item.href);
                const hasChildren = item.children && item.children.length > 0;

                return (
                  <div
                    key={item.href}
                    className="border-b border-surface-container/40 pb-2"
                  >
                    <Link
                      href={item.href}
                      tabIndex={isMobileMenuOpen ? 0 : -1}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block py-2 text-base font-semibold transition-colors duration-200 ${
                        active ? "text-primary" : "text-on-surface-variant"
                      }`}
                    >
                      {item.label}
                    </Link>

                    {hasChildren && (
                      <div className="pl-4 mt-1 space-y-1">
                        {item.children!.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            tabIndex={isMobileMenuOpen ? 0 : -1}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`block py-1.5 text-sm transition-colors duration-200 ${
                              pathname.startsWith(subItem.href)
                                ? "text-primary font-medium"
                                : "text-on-surface-variant hover:text-primary"
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Compact Sticky Desktop Navigation Bar (52px) */}
      <div className="hidden lg:block sticky top-0 z-[1100] w-full bg-surface-container-lowest/95 backdrop-blur-md shadow-xs border-b border-surface-container">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex items-center justify-between gap-1 py-0"
            aria-label="Menu chính"
          >
            {navItems.map((item, idx) => {
              const active = isActive(item.href);
              const hasChildren = item.children && item.children.length > 0;
              const isOpen = openDesktopHref === item.href;
              const isLastItem = idx === navItems.length - 1;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDesktopHref(item.href)}
                  onMouseLeave={() => setOpenDesktopHref(null)}
                >
                  <Link
                    href={item.href}
                    onClick={closeDesktopDropdown}
                    className={`inline-flex items-center gap-1.5 h-[50px] px-3.5 text-[15px] leading-none font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border-b-2 whitespace-nowrap rounded-t outline-none focus-visible:bg-surface-beige/60 ${
                      active
                        ? "text-primary border-accent bg-surface-beige/40"
                        : isOpen
                          ? "text-primary border-primary bg-surface-beige/60"
                          : "text-on-surface-variant hover:text-primary border-transparent hover:border-primary hover:bg-surface-beige/60"
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <span
                        className={`material-symbols-outlined text-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? "text-primary rotate-180"
                            : "text-outline-variant"
                        }`}
                      >
                        expand_more
                      </span>
                    )}
                  </Link>

                  {hasChildren && (
                    <div
                      className={`absolute top-full ${
                        isLastItem ? "right-0" : "left-0"
                      } z-50 flex flex-col bg-surface-container-lowest shadow-xl border border-surface-container rounded-b-xl py-2 px-2 min-w-[260px] origin-top transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "opacity-100 visible translate-y-0 scale-100 pointer-events-auto"
                          : "opacity-0 invisible translate-y-1.5 scale-[0.985] pointer-events-none"
                      }`}
                    >
                      {item.children!.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={closeDesktopDropdown}
                          className={`group/subitem px-3 py-2.5 rounded-lg text-sm leading-5 transition-colors duration-200 ease-out flex items-center justify-between outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                            pathname.startsWith(subItem.href)
                              ? "text-primary font-semibold bg-surface-beige"
                              : "text-on-surface-variant hover:text-primary hover:bg-surface-beige"
                          }`}
                        >
                          <span>{subItem.label}</span>
                          <span className="material-symbols-outlined text-[14px] text-outline opacity-0 -translate-x-1 group-hover/subitem:opacity-100 group-hover/subitem:translate-x-0 transition-all duration-200 ease-out">
                            chevron_right
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Search Modal */}
      <SearchModalClient
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}

export default Header;
