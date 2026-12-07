import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { UrlFilterBarClient } from "@/components/ui/UrlFilterBarClient";
import { NewsSubNav } from "./NewsSubNav";
import { getPaginationInfo } from "@/lib/pagination";
import type { LandingPage, Article, Province } from "@/payload-types";

export interface LocalNewsViewProps {
  landing?: LandingPage | null;
  articles: Article[];
  provinces: Province[];
  totalDocs: number;
  currentPage: number;
  pageSize: number;
  selectedProvince?: string;
  selectedRegion?: string;
}

const REGION_OPTIONS = [
  { value: "BAC", label: "Miền Bắc" },
  { value: "TRUNG", label: "Miền Trung" },
  { value: "NAM", label: "Miền Nam" },
];

export function LocalNewsView({
  landing,
  articles,
  provinces,
  totalDocs,
  currentPage,
  pageSize,
  selectedProvince,
  selectedRegion,
}: LocalNewsViewProps) {
  const pagination = getPaginationInfo(totalDocs, currentPage, pageSize);

  const title = landing?.heading || "OCOP Địa phương";
  const description =
    landing?.intro ||
    "Tin tức chuyển động, kết quả phân hạng sao, câu chuyện phát triển sản phẩm và kinh nghiệm từ các tỉnh, thành phố trên toàn quốc.";

  const filteredProvinces = selectedRegion
    ? provinces.filter((p) => p.region === selectedRegion)
    : provinces;

  const provinceOptions = filteredProvinces.map((p) => ({
    value: p.slug,
    label: p.name,
  }));

  return (
    <div className="w-full bg-surface pb-16">
      <NewsSubNav />

      <PageHero
        eyebrow="34 TỈNH THÀNH CHUYỂN ĐỘNG"
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Tin tức & Sự kiện", href: "/vi/tin-tuc-su-kien" },
          { label: "OCOP địa phương" },
        ]}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Filters */}
        <div className="mb-8">
          <UrlFilterBarClient
            fields={[
              {
                name: "region",
                label: "Vùng miền",
                options: REGION_OPTIONS,
                clearFields: ["province"],
              },
              {
                name: "province",
                label: "Tỉnh / Thành phố",
                options: provinceOptions,
              },
            ]}
          />
        </div>

        {/* Articles Grid — Editorial Magazine Rhythm (1 Spotlight + 2 Feature + 3 Grid on Page 1) */}
        {articles.length === 0 ? (
          <EmptyState
            title="Không tìm thấy bài viết địa phương phù hợp"
            description="Vui lòng thử chọn tỉnh, thành phố hoặc vùng miền khác."
            actionHref="/vi/tin-tuc-su-kien/ocop-dia-phuong"
            actionLabel="Xem tất cả tin địa phương"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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
          baseUrl="/vi/tin-tuc-su-kien/ocop-dia-phuong"
          searchParams={{
            region: selectedRegion,
            province: selectedProvince,
          }}
        />
      </div>
    </div>
  );
}

export default LocalNewsView;
