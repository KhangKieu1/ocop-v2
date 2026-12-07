import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { CardCarousel } from "@/components/ui/CardCarousel";
import { EventCard } from "@/components/ui/EventCard";
import { NewsSubNav } from "./NewsSubNav";
import type { LandingPage, Article, Event } from "@/payload-types";

export interface NewsLandingViewProps {
  landing?: LandingPage | null;
  news: Article[];
  upcomingEvents: Event[];
}

export function NewsLandingView({
  landing,
  news,
  upcomingEvents,
}: NewsLandingViewProps) {
  const [leadArticle, ...otherArticles] = news;

  const title = landing?.heading || "Tin tức & Sự kiện OCOP Việt Nam";
  const description =
    landing?.intro ||
    "Cổng cập nhật chính sách, phong trào OCOP các địa phương, và các chương trình xúc tiến thương mại nông sản.";

  return (
    <div className="w-full bg-surface pb-16">
      <NewsSubNav />

      <PageHero
        eyebrow="TRUNG TÂM TRUYỀN THÔNG & THỜI SỰ OCOP"
        title={title}
        description={description}
        breadcrumbs={[{ label: "Tin tức & Sự kiện" }]}
      />

      {/* Lead News & Secondary News (Nền be ấm giống Trang chủ) */}
      {leadArticle && (
        <section className="w-full bg-surface py-12">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div
                className={`${otherArticles.length > 0 ? "lg:col-span-7" : "lg:col-span-12"} flex flex-col`}
              >
                <ArticleCard
                  article={leadArticle}
                  variant="lead"
                  priority
                  className="h-full"
                />
              </div>
              {otherArticles.length > 0 && (
                <div className="lg:col-span-5 flex flex-col gap-4">
                  {otherArticles.slice(0, 3).map((article) => (
                    <ArticleCard
                      key={article.id || article.slug}
                      article={article}
                      variant="compact"
                      className="flex-1"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* More News Carousel / Grid (Xen kẽ dải nền trắng giống Trang chủ) */}
      {otherArticles.length > 3 && (() => {
        const remainingNews = otherArticles.slice(3);

        return (
          <section className="w-full bg-surface-container-lowest py-14 border-y border-surface-container/70">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader
                eyebrow="TIN MỚI CẬP NHẬT"
                title="Nhịp đập OCOP các địa phương"
                description="Thông tin các hoạt động đánh giá, phân hạng và xây dựng chuỗi giá trị nông sản."
                viewAllHref="/vi/tin-tuc-su-kien/ocop-dia-phuong"
                viewAllLabel="Xem thêm tin địa phương"
              />
              <CardCarousel itemCount={remainingNews.length}>
                {remainingNews.map((article) => (
                  <ArticleCard
                    key={article.id || article.slug}
                    article={article}
                  />
                ))}
              </CardCarousel>
            </div>
          </section>
        );
      })()}

      {/* Upcoming Events Calendar (Dải xanh ngọc dịu giống Trang chủ) */}
      {upcomingEvents.length > 0 && (
        <section className="w-full bg-surface-light-green py-14 border-b border-surface-container/60">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="XÚC TIẾN THƯƠNG MẠI"
              title="Sự kiện & Hội chợ sắp diễn ra"
              description="Lịch trình các phiên chợ OCOP, tuần lễ nông sản và hội nghị kết nối giao thương."
              viewAllHref="/vi/tin-tuc-su-kien/xuc-tien-thuong-mai"
              viewAllLabel="Xem tất cả sự kiện"
            />
            <CardCarousel itemCount={upcomingEvents.length}>
              {upcomingEvents.map((evt) => (
                <EventCard key={evt.id || evt.slug} event={evt} />
              ))}
            </CardCarousel>
          </div>
        </section>
      )}

      {/* Quick Links banner to Policies */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="p-8 rounded-2xl bg-primary text-on-primary flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <span className="font-label-md text-xs uppercase text-accent font-bold tracking-wider block mb-1">
              <Tr text="HỆ THỐNG VĂN BẢN" />
            </span>
            <h2 className="font-serif text-2xl font-bold text-white">
              <Tr text="Tra cứu Chính sách & Cơ chế hỗ trợ OCOP" />
            </h2>
            <p className="font-body-md text-sm text-white/80 mt-1 max-w-xl">
              <Tr text="Nghị định, thông tư và quyết định ban hành bộ tiêu chí đánh giá OCOP toàn quốc." />
            </p>
          </div>
          <LocaleLink
            href="/vi/tin-tuc-su-kien/chinh-sach-va-co-che"
            className="px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover text-primary font-bold text-sm tracking-wide transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0 inline-flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span><Tr text="Mở kho văn bản" /></span>
            <span className="material-symbols-outlined text-[18px]">
              policy
            </span>
          </LocaleLink>
        </div>
      </div>
    </div>
  );
}

export default NewsLandingView;
