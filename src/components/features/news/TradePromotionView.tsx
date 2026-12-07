import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { PageHero } from "@/components/ui/PageHero";
import { EventCard } from "@/components/ui/EventCard";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { NewsSubNav } from "./NewsSubNav";
import { getPaginationInfo } from "@/lib/pagination";
import type { Article, LandingPage, Event } from "@/payload-types";

export interface TradePromotionViewProps {
  landing?: LandingPage | null;
  events: Event[];
  totalDocs: number;
  articles?: Article[];
  currentPage: number;
  pageSize: number;
  status?: "upcoming" | "ongoing" | "ended" | "all";
}

const STATUS_TABS = [
  { value: "all", label: "Tất cả" },
  { value: "upcoming", label: "Sắp diễn ra" },
  { value: "ongoing", label: "Đang diễn ra" },
  { value: "ended", label: "Đã kết thúc" },
];

export function TradePromotionView({
  landing,
  events,
  totalDocs,
  articles = [],
  currentPage,
  pageSize,
  status = "all",
}: TradePromotionViewProps) {
  const pagination = getPaginationInfo(totalDocs, currentPage, pageSize);

  const title = landing?.heading || "Xúc tiến Thương mại OCOP";
  const description =
    landing?.intro ||
    "Lịch trình các hội chợ triển lãm, diễn đàn kết nối cung cầu và chương trình xúc tiến bán hàng OCOP trên toàn quốc và quốc tế.";

  return (
    <div className="w-full bg-surface pb-16">
      <NewsSubNav />

      <PageHero
        eyebrow="KẾT NỐI GIAO THƯƠNG QUỐC GIA"
        title={title}
        description={description}
        breadcrumbs={[
          { label: "Tin tức & Sự kiện", href: "/vi/tin-tuc-su-kien" },
          { label: "Xúc tiến thương mại" },
        ]}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 border-b border-surface-container pb-4 mb-8 overflow-x-auto no-scrollbar">
          {STATUS_TABS.map((tab) => {
            const isSelected = (status || "all") === tab.value;
            const href =
              tab.value === "all"
                ? "/vi/tin-tuc-su-kien/xuc-tien-thuong-mai"
                : `/vi/tin-tuc-su-kien/xuc-tien-thuong-mai?status=${tab.value}`;

            return (
              <LocaleLink
                key={tab.value}
                href={href}
                className={`px-4 py-2 rounded-lg font-label-md text-xs sm:text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                  isSelected
                    ? "bg-secondary text-on-secondary shadow-xs"
                    : "bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container"
                }`}
              >
                <Tr text={tab.label} />
              </LocaleLink>
            );
          })}
        </div>

        {/* Events Grid */}
        {events.length === 0 ? (
          <EmptyState
            title="Không có sự kiện nào"
            description="Hiện không có sự kiện nào trong danh mục đã chọn. Vui lòng quay lại xem toàn bộ sự kiện."
            actionHref="/vi/tin-tuc-su-kien/xuc-tien-thuong-mai"
            actionLabel="Xem tất cả sự kiện"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {events.map((evt) => (
              <EventCard key={evt.id || evt.slug} event={evt} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          pagination={pagination}
          baseUrl="/vi/tin-tuc-su-kien/xuc-tien-thuong-mai"
          searchParams={{ status: status !== "all" ? status : undefined }}
        />

        {articles.length > 0 && (
          <section className="mt-14 pt-10 border-t border-surface-container">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mb-6">
              Tin bài hoạt động Xúc tiến thương mại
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

export default TradePromotionView;
