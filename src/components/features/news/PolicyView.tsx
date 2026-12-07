import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { LegalDocRow } from "@/components/ui/LegalDocRow";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { UrlFilterBarClient } from "@/components/ui/UrlFilterBarClient";
import { NewsSubNav } from "./NewsSubNav";
import { getPaginationInfo } from "@/lib/pagination";
import type { Article, LandingPage, LegalDocument } from "@/payload-types";

export interface PolicyViewProps {
  landing?: LandingPage | null;
  docs: LegalDocument[];
  totalDocs: number;
  articles?: Article[];
  currentPage: number;
  pageSize: number;
  level?: string;
  authority?: string;
  year?: string;
  query?: string;
}

const LEVEL_OPTIONS = [
  { value: "LUAT", label: "Luật" },
  { value: "NGHI_DINH", label: "Nghị định" },
  { value: "THONG_TU", label: "Thông tư" },
  { value: "QUYET_DINH", label: "Quyết định" },
  { value: "KE_HOACH", label: "Kế hoạch" },
  { value: "KHAC", label: "Văn bản khác" },
];

const AUTHORITY_OPTIONS = [
  { value: "Chính phủ", label: "Chính phủ / Thủ tướng" },
  { value: "Bộ Nông nghiệp", label: "Bộ Nông nghiệp và PTNT" },
  { value: "Bộ Công Thương", label: "Bộ Công Thương" },
  { value: "Bộ Văn hóa", label: "Bộ Văn hóa, Thể thao và Du lịch" },
];

const YEAR_OPTIONS = [
  { value: "2026", label: "Năm 2026" },
  { value: "2025", label: "Năm 2025" },
  { value: "2024", label: "Năm 2024" },
];

export function PolicyView({
  landing,
  docs,
  totalDocs,
  articles = [],
  currentPage,
  pageSize,
  level,
  authority,
  year,
  query,
}: PolicyViewProps) {
  const pagination = getPaginationInfo(totalDocs, currentPage, pageSize);

  const title = landing?.heading || "Chính sách & Cơ chế OCOP";
  const description =
    landing?.intro ||
    "Hệ thống văn bản quy phạm pháp luật, nghị định, thông tư và cơ chế hỗ trợ phát triển chuỗi giá trị sản phẩm OCOP toàn quốc.";

  return (
    <div className="w-full bg-surface pb-16">
      <NewsSubNav />

      <PageHero
        eyebrow="KHO LƯU TRỮ VĂN BẢN QUỐC GIA"
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Tin tức & Sự kiện", href: "/vi/tin-tuc-su-kien" },
          { label: "Chính sách & Cơ chế" },
        ]}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Filter Bar */}
        <div className="mb-8">
          <UrlFilterBarClient
            fields={[
              {
                name: "level",
                label: "Cấp văn bản",
                options: LEVEL_OPTIONS,
              },
              {
                name: "authority",
                label: "Cơ quan ban hành",
                options: AUTHORITY_OPTIONS,
              },
              {
                name: "year",
                label: "Năm ban hành",
                options: YEAR_OPTIONS,
              },
            ]}
          />
        </div>

        {/* Legal Documents List */}
        {docs.length === 0 ? (
          <EmptyState
            title="Không tìm thấy văn bản phù hợp"
            description="Vui lòng thử tìm kiếm với từ khóa hoặc cấp văn bản khác."
            actionHref="/vi/tin-tuc-su-kien/chinh-sach-va-co-che"
            actionLabel="Xem tất cả văn bản"
          />
        ) : (
          <div className="space-y-4">
            {docs.map((doc) => (
              <LegalDocRow key={doc.id || doc.slug} doc={doc} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          pagination={pagination}
          baseUrl="/vi/tin-tuc-su-kien/chinh-sach-va-co-che"
          searchParams={{ level, authority, year, q: query }}
        />

        {articles.length > 0 && (
          <section className="mt-14 pt-10 border-t border-surface-container">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mb-6">
              Tin bài phổ biến Chính sách &amp; Cơ chế OCOP
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.id || article.slug} article={article} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default PolicyView;
