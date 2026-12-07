import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { MediaImage } from "./MediaImage";
import { Badge } from "./Badge";
import { ActionArrowLink } from "./ActionArrowLink";
import { getDocPath } from "@/lib/paths";
import { formatProvinceShortName } from "@/lib/province-utils";
import type { Article, Province } from "@/payload-types";

const TOPIC_LABELS: Record<string, string> = {
  GENERAL: "Tin tức chung",
  POLICY: "Chính sách & Cơ chế",
  TRADE: "Xúc tiến thương mại",
  TRADE_PROMOTION: "Xúc tiến thương mại",
  LOCAL_OCOP: "OCOP địa phương",
  OVERVIEW: "Tổng quan hội nhập",
  EXPORT_MARKET: "Xuất khẩu & Thị trường",
  STANDARDS: "Tiêu chuẩn & Chứng nhận",
  DIGITAL: "Chuyển đổi số OCOP",
  CULTURE: "Văn hóa & Bản địa",
  REPORTAGE: "Phóng sự đa phương tiện",
  MULTIMEDIA: "Phóng sự đa phương tiện",
  JOURNEY: "Hành trình chủ thể",
  PRODUCER_JOURNEY: "Hành trình chủ thể",
};

export interface ArticleCardProps {
  article: Article;
  variant?: "default" | "lead" | "compact" | "horizontal" | "spotlight";
  className?: string;
  priority?: boolean;
}

export function ArticleCard({
  article,
  variant = "default",
  className = "",
  priority = false,
}: ArticleCardProps) {
  const href = getDocPath("articles", article);
  const provinceName =
    typeof article.province === "object" && article.province !== null
      ? formatProvinceShortName((article.province as Province).name)
      : undefined;
  const topicLabel =
    (article.topic && TOPIC_LABELS[article.topic]) ||
    provinceName ||
    (article.kind === "STORY" ? "Câu chuyện OCOP" : "Tin tức OCOP");

  const formattedDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : null;

  if (variant === "compact") {
    return (
      <article
        className={`flex gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-2xl bg-surface-container-lowest border border-surface-container/60 hover:shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group ${className}`}
      >
        <LocaleLink
          href={href}
          className="relative w-24 min-h-24 sm:w-36 sm:min-h-32 self-stretch shrink-0 rounded-xl overflow-hidden bg-surface-container"
        >
          <MediaImage
            media={article.coverImage}
            fill
            sizes="160px"
            className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          />
        </LocaleLink>
        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <div>
            <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-secondary block mb-1">
              <Tr text={topicLabel} />
            </span>
            <h4 className="font-serif text-sm sm:text-base font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] line-clamp-2 leading-snug">
              <LocaleLink href={href}>{article.title}</LocaleLink>
            </h4>
            {article.excerpt && (
              <p className="hidden sm:line-clamp-2 text-[13px] text-on-surface-variant mt-1.5 leading-relaxed">
                {article.excerpt}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between gap-2 text-[11.5px] sm:text-xs text-on-surface-variant font-body-sm mt-auto pt-2">
            {formattedDate ? (
              <time dateTime={article.publishedAt || ""}>{formattedDate}</time>
            ) : (
              <span />
            )}
          </div>
        </div>
      </article>
    );
  }

  if (variant === "lead") {
    return (
      <article
        className={`bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col group border border-surface-container/60 ${className}`}
      >
        <div className="relative w-full aspect-16/9 overflow-hidden bg-surface-container">
          <MediaImage
            media={article.coverImage}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          />
          <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4">
            <Badge variant="primary"><Tr text="Tiêu điểm" /></Badge>
          </div>
        </div>

        <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium">
              {formattedDate && (
                <time dateTime={article.publishedAt || ""}>
                  {formattedDate}
                </time>
              )}
              {provinceName && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{provinceName}</span>
                </>
              )}
            </div>
            <h3 className="font-serif text-lg sm:text-xl md:text-2xl font-bold text-primary mt-2 group-hover:text-secondary transition-colors line-clamp-2 leading-snug">
              <LocaleLink href={href}>{article.title}</LocaleLink>
            </h3>
            {article.excerpt && (
              <p className="font-body-md text-xs sm:text-sm md:text-base text-on-surface-variant mt-2.5 sm:mt-3 line-clamp-3 leading-relaxed">
                {article.excerpt}
              </p>
            )}
          </div>

          <div className="pt-4 mt-4 sm:pt-6 sm:mt-6 border-t border-surface-container flex items-center justify-between">
            <ActionArrowLink href={href} label="Đọc toàn văn" />
          </div>
        </div>
      </article>
    );
  }

  if (variant === "spotlight") {
    return (
      <article
        className={`bg-surface-container-lowest rounded-3xl overflow-hidden border border-surface-container/80 shadow-xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] grid grid-cols-1 lg:grid-cols-12 group ${className}`}
      >
        <LocaleLink
          href={href}
          className="lg:col-span-7 relative aspect-16/10 lg:aspect-auto lg:min-h-[38vh] overflow-hidden bg-surface-container block"
        >
          <MediaImage
            media={article.coverImage}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          />
          <div className="absolute top-4 left-4">
            <Badge variant="primary"><Tr text="Tiêu điểm chuyên mục" /></Badge>
          </div>
        </LocaleLink>

        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant mb-3 font-medium">
              <span className="text-secondary font-bold uppercase tracking-wider">
                <Tr text={topicLabel} />
              </span>
              {formattedDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.publishedAt || ""}>
                    {formattedDate}
                  </time>
                </>
              )}
              {provinceName && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{provinceName}</span>
                </>
              )}
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary group-hover:text-secondary transition-colors mb-4 leading-snug">
              <LocaleLink href={href}>{article.title}</LocaleLink>
            </h2>

            {article.excerpt && (
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed line-clamp-4 font-body-md mb-6">
                {article.excerpt}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-surface-container/60 flex items-center justify-between">
            <ActionArrowLink href={href} label="Đọc bài tiêu điểm" />
          </div>
        </div>
      </article>
    );
  }

  // Default grid card
  return (
    <article
      className={`bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col group border border-surface-container/60 ${className}`}
    >
      <div className="relative w-full aspect-16/10 overflow-hidden bg-surface-container">
        <MediaImage
          media={article.coverImage}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        />
        {article.kind === "STORY" && (
          <div className="absolute top-3 left-3">
            <Badge variant="terracotta"><Tr text="Câu chuyện" /></Badge>
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <div className="h-5 flex items-center justify-between gap-2 text-xs text-on-surface-variant font-medium mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary truncate">
              <Tr text={topicLabel} />
            </span>
            {formattedDate && (
              <time
                dateTime={article.publishedAt || ""}
                className="shrink-0 text-[11px] text-on-surface-variant/80"
              >
                {formattedDate}
              </time>
            )}
          </div>
          <div className="min-h-[3.35rem]">
            <h3 className="font-serif text-lg font-bold text-primary group-hover:text-secondary transition-colors line-clamp-2 leading-[1.45] py-[1px]">
              <LocaleLink href={href}>{article.title}</LocaleLink>
            </h3>
          </div>
          <div className="mt-2 min-h-[2.7rem]">
            <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
              {article.excerpt || (
                <Tr text="Chuyên trang thông tin điện tử cập nhật hoạt động phát triển sản phẩm và giá trị văn hóa OCOP Việt Nam." />
              )}
            </p>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-surface-container/60 flex items-center justify-between text-xs">
          <ActionArrowLink
            href={href}
            label="Chi tiết"
            icon="chevron_right"
            size="sm"
          />
        </div>
      </div>
    </article>
  );
}

export default ArticleCard;
