import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { PageHero } from "@/components/ui/PageHero";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { UrlFilterBarClient } from "@/components/ui/UrlFilterBarClient";
import { ActionArrowPill } from "@/components/ui/ActionArrowLink";
import { IntegrationSubNav } from "./IntegrationSubNav";
import { getPaginationInfo } from "@/lib/pagination";
import type { LandingPage, Province } from "@/payload-types";
import type { PaginatedArticlesResult } from "@/lib/data/articles";

export interface IntegrationListViewProps {
  landing?: LandingPage | null;
  result: PaginatedArticlesResult;
  provinces: Province[];
  baseUrl: string;
  pageTitle: string;
  pageDescription: string;
  selectedPillar?: string;
  selectedMarket?: string;
  selectedProvince?: string;
  breadcrumbItems?: Array<{ label: string; href?: string }>;
  showPillarCards?: boolean;
  headerContent?: React.ReactNode;
}

const PILLAR_OPTIONS = [
  { value: "EXPORT_MARKET", label: "Xuất khẩu & Thị trường" },
  { value: "STANDARDS", label: "Tiêu chuẩn & Chứng nhận" },
  { value: "DIGITAL", label: "Chuyển đổi số OCOP" },
];

const MARKET_OPTIONS = [
  { value: "EU", label: "Châu Âu (EU)" },
  { value: "US", label: "Hoa Kỳ" },
  { value: "JAPAN", label: "Nhật Bản" },
  { value: "CHINA", label: "Trung Quốc" },
  { value: "HALAL", label: "Thị trường Halal" },
];

export function IntegrationListView({
  landing,
  result,
  provinces,
  baseUrl,
  pageTitle,
  pageDescription,
  selectedPillar,
  selectedMarket,
  selectedProvince,
  breadcrumbItems,
  showPillarCards = false,
  headerContent,
}: IntegrationListViewProps) {
  const {
    docs: articles,
    totalDocs,
    page: currentPage,
    limit: pageSize,
  } = result;
  const pagination = getPaginationInfo(totalDocs, currentPage, pageSize);

  const title = landing?.heading || pageTitle;
  const description = landing?.intro || pageDescription;

  const provinceOptions = provinces.map((p) => ({
    value: p.slug,
    label: p.name,
  }));

  const filterFields = [
    ...(showPillarCards || baseUrl.endsWith("/ocop-hoi-nhap")
      ? [
          {
            name: "pillar",
            label: "Trụ cột hội nhập",
            options: PILLAR_OPTIONS,
          },
        ]
      : []),
    ...(baseUrl.includes("xuat-khau")
      ? [
          {
            name: "marketCode",
            label: "Thị trường mục tiêu",
            options: MARKET_OPTIONS,
          },
        ]
      : []),
    {
      name: "province",
      label: "Địa phương",
      options: provinceOptions,
    },
  ];

  const defaultBreadcrumbs = [
    {
      label: "OCOP Hội nhập",
      href: baseUrl.endsWith("/ocop-hoi-nhap") ? undefined : "/vi/ocop-hoi-nhap",
    },
    ...(!baseUrl.endsWith("/ocop-hoi-nhap") ? [{ label: pageTitle }] : []),
  ];

  return (
    <div className="w-full bg-surface pb-16">
      <IntegrationSubNav />

      <PageHero
        eyebrow="HỘI NHẬP KINH TẾ QUỐC TẾ & CHUỖI GIÁ TRỊ TOÀN CẦU"
        title={title}
        description={description}
        breadcrumbs={breadcrumbItems || defaultBreadcrumbs}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {headerContent}

        {/* 3 Pillar Cards (When on overview page) */}
        {showPillarCards && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <LocaleLink
              href="/vi/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te"
              className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container/80 shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group flex flex-col justify-between outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <span className="material-symbols-outlined text-[28px]">
                    public
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] mb-2">
                  <Tr text="Xuất khẩu & Thị trường" />
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <Tr text="Tận dụng các hiệp định thương mại tự do (EVFTA, CPTPP, RCEP) để đưa sản phẩm OCOP ra biển lớn." />
                </p>
              </div>
              <div className="mt-4">
                <ActionArrowPill label="Khám phá thị trường" size="sm" />
              </div>
            </LocaleLink>

            <LocaleLink
              href="/vi/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te"
              className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container/80 shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group flex flex-col justify-between outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <span className="material-symbols-outlined text-[28px]">
                    verified
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] mb-2">
                  <Tr text="Tiêu chuẩn & Chứng nhận" />
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <Tr text="Đáp ứng rào cản kỹ thuật khắt khe: GlobalGAP, Organic, FDA, Halal, ISO 22000 và bảo hộ quyền SHTT." />
                </p>
              </div>
              <div className="mt-4">
                <ActionArrowPill label="Tìm hiểu tiêu chuẩn" size="sm" />
              </div>
            </LocaleLink>

            <LocaleLink
              href="/vi/ocop-hoi-nhap/chuyen-doi-so-ocop"
              className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container/80 shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group flex flex-col justify-between outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <span className="material-symbols-outlined text-[28px]">
                    qr_code_scanner
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] mb-2">
                  <Tr text="Chuyển đổi số OCOP" />
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <Tr text="Số hóa chuỗi cung ứng, minh bạch dữ liệu nhật ký canh tác số và thương mại điện tử xuyên biên giới." />
                </p>
              </div>
              <div className="mt-4">
                <ActionArrowPill label="Xem giải pháp số" size="sm" />
              </div>
            </LocaleLink>
          </div>
        )}

        {/* Filter Bar */}
        <div className="mb-8">
          <UrlFilterBarClient fields={filterFields} />
        </div>

        {/* Articles List — Editorial Magazine Rhythm (1 Spotlight + 2 Feature + 3 Grid on Page 1) */}
        {articles.length === 0 ? (
          <EmptyState
            title="Chưa có bài viết phù hợp"
            description="Vui lòng thử chọn trụ cột hoặc địa phương khác."
            actionHref={baseUrl}
            actionLabel="Xóa bộ lọc"
          />
        ) : currentPage === 1 && articles.length >= 4 ? (
          <div className="space-y-8">
            <ArticleCard
              article={articles[0]}
              variant="spotlight"
              priority
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.slice(1, 3).map((article) => (
                <ArticleCard
                  key={article.id || article.slug}
                  article={article}
                  priority
                />
              ))}
            </div>

            {articles.length > 3 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.slice(3).map((article) => (
                  <ArticleCard
                    key={article.id || article.slug}
                    article={article}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, idx) => (
              <ArticleCard
                key={article.id || article.slug}
                article={article}
                priority={idx < 3}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          pagination={pagination}
          baseUrl={baseUrl}
          searchParams={{
            pillar: selectedPillar,
            marketCode: selectedMarket,
            province: selectedProvince,
          }}
        />
      </div>
    </div>
  );
}
