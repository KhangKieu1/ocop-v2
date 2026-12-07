import React from "react";
import Link from "next/link";
import { RichText } from "@/components/ui/RichText";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { ProductCard } from "@/components/ui/ProductCard";
import { CardCarousel } from "@/components/ui/CardCarousel";
import { ActionArrowLink } from "@/components/ui/ActionArrowLink";
import { ReadingProgressClient } from "@/components/ui/ReadingProgressClient";
import { EmagazineViewClient } from "@/components/ui/EmagazineViewClient";
import { NewsSubNav } from "./NewsSubNav";
import type { Article, Product, Province } from "@/payload-types";

export interface NewsDetailViewProps {
  article: Article;
  relatedArticles: Article[];
  relatedProducts?: Product[];
}

export function NewsDetailView({
  article,
  relatedArticles,
  relatedProducts = [],
}: NewsDetailViewProps) {
  const provinceName =
    typeof article.province === "object" && article.province !== null
      ? (article.province as Province).name
      : undefined;

  const formattedDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Ho_Chi_Minh",
      })
    : null;

  const breadcrumbs = [
    { label: "Tin tức & Sự kiện", href: "/vi/tin-tuc-su-kien" },
    { label: article.title },
  ];

  return (
    <article className="w-full bg-surface pb-20 relative">
      <ReadingProgressClient />
      <NewsSubNav />

      <EmagazineViewClient
        article={article}
        breadcrumbs={breadcrumbs}
        categoryLabel="Chuyên san Tin tức OCOP"
        magazineIssueLabel="Ban Biên Tập OCOP"
        provinceName={provinceName}
        formattedDate={formattedDate}
        defaultFullBleed={article.coverStyle === "FULL_BLEED"}
        footerSlot={
          <div className="mt-10 pt-6 border-t border-surface-container flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-on-surface-variant font-body-sm">
              <span>Ấn phẩm: </span>
              <strong className="text-primary font-semibold">
                Cổng thông tin điện tử OCOP Việt Nam
              </strong>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/vi/tin-tuc-su-kien"
                className="px-4 py-2 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary font-label-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <span className="material-symbols-outlined text-[16px]">
                  arrow_back
                </span>
                <span>Về chuyên mục Tin tức</span>
              </Link>
            </div>
          </div>
        }
      >
        {article.content ? (
          <RichText content={article.content} />
        ) : (
          <div className="py-8 text-on-surface-variant italic text-center">
            Nội dung chi tiết của bản tin đang được đồng bộ và cập nhật...
          </div>
        )}
      </EmagazineViewClient>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <section className="mt-12 pt-10 border-t border-surface-container">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <span className="font-label-md text-xs text-secondary font-bold uppercase tracking-wider block">
                  SẢN PHẨM OCOP GẮN KÈM
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-1">
                  Sản phẩm OCOP liên quan trong bài viết
                </h2>
              </div>
              <ActionArrowLink
                href="/vi/san-pham-ocop"
                label="Xem tất cả sản phẩm"
                icon="chevron_right"
                size="sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id || p.slug} product={p} />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <section className="mt-12 pt-10 border-t border-surface-container">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <span className="font-label-md text-xs text-secondary font-bold uppercase tracking-wider block">
                  ĐỌC TIẾP TRONG SỐ NÀY
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-1">
                  Tin tức &amp; Sự kiện liên quan
                </h2>
              </div>
              <ActionArrowLink
                href="/vi/tin-tuc-su-kien"
                label="Xem tất cả tin"
                size="sm"
              />
            </div>
            <CardCarousel
              itemCount={relatedArticles.length}
              columns={4}
              alwaysCarousel
              showPageCounter={false}
            >
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.id || rel.slug} article={rel} />
              ))}
            </CardCarousel>
          </section>
        </div>
      )}
    </article>
  );
}

export default NewsDetailView;
