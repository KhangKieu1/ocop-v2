import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { PageHero } from "@/components/ui/PageHero";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { MediaImage } from "@/components/ui/MediaImage";
import { Badge } from "@/components/ui/Badge";
import { StoriesSubNav } from "./StoriesSubNav";
import { getPaginationInfo } from "@/lib/pagination";
import { getDocPath } from "@/lib/paths";
import type { LandingPage, Province } from "@/payload-types";
import type { PaginatedArticlesResult } from "@/lib/data/articles";

export interface StoriesListViewProps {
  landing?: LandingPage | null;
  result: PaginatedArticlesResult;
  provinces: Province[];
  baseUrl: string;
  pageTitle: string;
  pageDescription: string;
  selectedProvince?: string;
  breadcrumbItems?: Array<{ label: string; href?: string }>;
}

export function StoriesListView({
  landing,
  result,
  baseUrl,
  pageTitle,
  pageDescription,
  selectedProvince,
  breadcrumbItems,
}: StoriesListViewProps) {
  const {
    docs: articles,
    totalDocs,
    page: currentPage,
    limit: pageSize,
  } = result;
  const pagination = getPaginationInfo(totalDocs, currentPage, pageSize);

  const title = landing?.heading || pageTitle;
  const description = landing?.intro || pageDescription;

  const defaultBreadcrumbs = [
    {
      label: "Câu chuyện OCOP",
      href: baseUrl.endsWith("/cau-chuyen-ocop")
        ? undefined
        : "/vi/cau-chuyen-ocop",
    },
    ...(!baseUrl.endsWith("/cau-chuyen-ocop") ? [{ label: pageTitle }] : []),
  ];

  const leadStory = currentPage === 1 && !selectedProvince ? articles[0] : null;
  const remainingStories = leadStory ? articles.slice(1) : articles;

  return (
    <div className="w-full bg-surface pb-16">
      <StoriesSubNav />

      <PageHero
        eyebrow="HỒN SẢN PHẨM & TINH HOA VĂN HÓA BẢN ĐỊA"
        title={title}
        description={description}
        breadcrumbs={breadcrumbItems || defaultBreadcrumbs}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Lead Story Spotlight (Page 1) */}
        {leadStory && (
          <div className="mb-12">
            <div className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-surface-container/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 group">
              <div className="lg:col-span-7 relative aspect-16/10 lg:aspect-auto overflow-hidden bg-surface-container">
                <MediaImage
                  media={leadStory.coverImage}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="primary"><Tr text="Ký sự Điền dã" /></Badge>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-3 font-medium">
                    <span className="text-secondary font-bold uppercase tracking-wider">
                      <Tr text="TIÊU ĐIỂM HỒN NÔNG SẢN" />
                    </span>
                    {leadStory.readingMinutes && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span><Tr text={`${leadStory.readingMinutes} phút đọc`} /></span>
                      </>
                    )}
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] mb-4 leading-snug">
                    <LocaleLink href={getDocPath("articles", leadStory)}>
                      {leadStory.title}
                    </LocaleLink>
                  </h2>

                  {leadStory.excerpt && (
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed line-clamp-4 font-body-md mb-6">
                      {leadStory.excerpt}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-surface-container/60 flex items-center justify-between">
                  <LocaleLink
                    href={getDocPath("articles", leadStory)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-semibold hover:bg-primary-action transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-2xs outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <span><Tr text="Đọc câu chuyện" /></span>
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_forward
                    </span>
                  </LocaleLink>
                  <span className="text-xs text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-accent">
                      auto_stories
                    </span>
                    <span><Tr text="Hồ sơ di sản" /></span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stories Grid */}
        {articles.length === 0 ? (
          <EmptyState
            title="Chưa có câu chuyện phù hợp"
            description="Vui lòng quay lại sau hoặc khám phá các chuyên mục khác."
            actionHref={baseUrl}
            actionLabel="Xem tất cả câu chuyện"
          />
        ) : leadStory && remainingStories.length >= 3 ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {remainingStories.slice(0, 2).map((story) => (
                <ArticleCard key={story.id || story.slug} article={story} />
              ))}
            </div>
            {remainingStories.length > 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {remainingStories.slice(2).map((story) => (
                  <ArticleCard key={story.id || story.slug} article={story} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {remainingStories.map((story, idx) => (
              <ArticleCard
                key={story.id || story.slug}
                article={story}
                priority={!leadStory && idx < 3}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          pagination={pagination}
          baseUrl={baseUrl}
          searchParams={{
            province: selectedProvince,
          }}
        />
      </div>
    </div>
  );
}
