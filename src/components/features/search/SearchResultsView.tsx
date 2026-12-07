import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { type AppLocale, tr } from "@/lib/i18n";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { MediaImage } from "@/components/ui/MediaImage";
import { getPaginationInfo } from "@/lib/pagination";
import type { SearchResult, SearchType } from "@/lib/data/search";
import type { Province } from "@/payload-types";

export interface SearchResultsViewProps {
  result: SearchResult;
  query: string;
  selectedType: string;
  selectedProvince?: string;
  provinces: Province[];
  baseUrl: string;
  locale?: AppLocale;
}

const CHIP_TYPES: Array<{ id: SearchType; label: string }> = [
  { id: "ALL", label: "Tất cả" },
  { id: "ARTICLE", label: "Bài viết & Tin tức" },
  { id: "PRODUCT", label: "Sản phẩm OCOP" },
  { id: "DESTINATION", label: "Điểm đến du lịch" },
  { id: "EVENT", label: "Sự kiện" },
  { id: "LEGAL", label: "Văn bản chính sách" },
];

export function SearchResultsView({
  result,
  query,
  selectedType,
  selectedProvince,
  baseUrl,
  locale = "vi",
}: SearchResultsViewProps) {
  const currentType = (selectedType.toUpperCase() as SearchType) || "ALL";
  const visibleItems = result.items.filter((item) => item.type !== "PRODUCER");

  return (
    <div className="w-full bg-surface min-h-screen pb-16">
      <PageHero
        eyebrow="CỔNG TRA CỨU DỮ LIỆU QUỐC GIA"
        title="Tra Cứu & Tìm Kiếm Dữ Liệu OCOP"
        description="Tìm kiếm nhanh sản phẩm OCOP đạt sao, câu chuyện văn hóa, điểm đến du lịch, sự kiện và văn bản chính sách."
        breadcrumbs={[{ label: "Tra cứu & Tìm kiếm" }]}
      >
        <div className="max-w-3xl">
          <form
            method="GET"
            action={baseUrl}
            className="flex flex-col sm:flex-row gap-2.5 bg-white p-2 rounded-2xl shadow-lg border border-white/20"
          >
            <div className="flex-1 flex items-center px-3">
              <span className="material-symbols-outlined text-[22px] text-primary mr-2">
                search
              </span>
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder={tr(
                  "Tìm sản phẩm, câu chuyện, làng nghề, sự kiện, văn bản...",
                  locale,
                )}
                className="w-full bg-transparent text-sm sm:text-base text-on-surface focus:outline-none placeholder:text-outline"
              />
            </div>

            {selectedType && selectedType !== "ALL" && (
              <input type="hidden" name="type" value={selectedType} />
            )}
            {selectedProvince && (
              <input type="hidden" name="province" value={selectedProvince} />
            )}

            <button
              type="submit"
              className="px-6 py-3 bg-primary hover:bg-primary-container text-white rounded-xl text-sm font-semibold transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center gap-2 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <span><Tr text="Tìm kiếm" /></span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </form>

          {query && (
            <div className="mt-4">
              <p className="text-sm text-white/85 font-body-sm">
                <Tr text="Kết quả cho từ khóa" /> &ldquo;
                <strong className="text-accent font-bold">{query}</strong>&rdquo; ·{" "}
                <span className="text-tertiary-fixed-dim font-semibold">
                  {result.totalItems} <Tr text="kết quả" />
                </span>
              </p>
            </div>
          )}

          {query && (
            <div className="mt-5 pt-4 border-t border-white/15 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-2 min-w-max">
                {CHIP_TYPES.map((chip) => {
                  const isActive = currentType === chip.id;
                  const count = result.facets[chip.id] ?? 0;
                  const chipUrl = `${baseUrl}?q=${encodeURIComponent(query)}&type=${chip.id}${selectedProvince ? `&province=${selectedProvince}` : ""}`;

                  return (
                    <LocaleLink
                      key={chip.id}
                      href={chipUrl}
                      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                        isActive
                          ? "bg-accent text-primary font-bold shadow-xs"
                          : "bg-white/10 text-white/90 hover:bg-white/20 border border-white/20"
                      }`}
                    >
                      <span><Tr text={chip.label} /></span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold ${
                          isActive
                            ? "bg-primary/15 text-primary"
                            : "bg-white/15 text-white"
                        }`}
                      >
                        {count}
                      </span>
                      </LocaleLink>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </PageHero>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Results List */}
        {!query ? (
          <EmptyState
            title="Nhập từ khóa để tra cứu"
            description="Tìm kiếm nhanh thông tin sản phẩm OCOP đạt sao, câu chuyện văn hóa, điểm đến du lịch, sự kiện xúc tiến thương mại và văn bản pháp lý."
          />
        ) : visibleItems.length === 0 ? (
          <EmptyState
            title="Không tìm thấy kết quả phù hợp"
            description={
              locale === "en"
                ? `No records matched "${query}". Please check spelling or try a broader keyword.`
                : `Không có nội dung nào khớp với từ khóa "${query}". Hãy thử kiểm tra lỗi chính tả hoặc tìm kiếm bằng từ khóa tổng quát hơn.`
            }
          />
        ) : (
          <div className="space-y-4 mb-12">
            {visibleItems.map((item) => (
              <article
                key={`${item.type}-${item.id}`}
                className="bg-surface-container-lowest rounded-2xl p-5 sm:p-6 border border-surface-container/70 shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col sm:flex-row gap-5 group"
              >
                {item.coverImage && (
                  <div className="relative w-full sm:w-48 aspect-16/10 rounded-xl overflow-hidden bg-surface-container shrink-0">
                    <MediaImage
                      media={item.coverImage}
                      fill
                      sizes="(max-width: 640px) 100vw, 192px"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                    />
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline"><Tr text={item.typeLabel} /></Badge>
                      {item.provinceName && (
                        <span className="text-xs text-secondary font-semibold uppercase tracking-wider">
                          {item.provinceName}
                        </span>
                      )}
                    </div>

                    <h2 className="font-serif text-lg sm:text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] leading-snug mb-2">
                      <LocaleLink href={item.path}>{item.title}</LocaleLink>
                    </h2>

                    {item.excerpt && (
                      <p className="text-sm text-on-surface-variant line-clamp-2 leading-relaxed font-body-sm">
                        {item.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-surface-container/60 flex items-center justify-between">
                    <LocaleLink
                      href={item.path}
                      className="text-xs font-semibold text-primary group-hover:text-secondary inline-flex items-center gap-1"
                    >
                      <span><Tr text="Xem chi tiết" /></span>
                      <span className="material-symbols-outlined text-[14px]">
                        arrow_forward
                      </span>
                    </LocaleLink>

                    {item.publishedAt && (
                      <span className="text-xs text-on-surface-variant/70">
                        {new Date(item.publishedAt).toLocaleDateString("vi-VN")}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {result.totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <Pagination
              pagination={getPaginationInfo(
                result.totalItems,
                result.page,
                result.pageSize,
              )}
              baseUrl={baseUrl}
              searchParams={{
                q: query,
                type: selectedType,
                province: selectedProvince,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResultsView;
