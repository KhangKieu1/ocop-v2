import React from "react";
import { RichText } from "@/components/ui/RichText";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { ProductCard } from "@/components/ui/ProductCard";
import { CardCarousel } from "@/components/ui/CardCarousel";
import { ActionArrowLink } from "@/components/ui/ActionArrowLink";
import { ReadingProgressClient } from "@/components/ui/ReadingProgressClient";
import { EmagazineViewClient } from "@/components/ui/EmagazineViewClient";
import { StoriesSubNav } from "./StoriesSubNav";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import type { Article, Product, Province } from "@/payload-types";

export interface StoryDetailViewProps {
  article: Article;
  relatedStories?: Article[];
  relatedProducts?: Product[];
}

const topicLabels: Record<string, string> = {
  CULTURE: "Văn hóa & Tinh hoa bản địa",
  REPORTAGE: "Phóng sự đa phương tiện",
  JOURNEY: "Hành trình chủ thể OCOP",
};

export function StoryDetailView({
  article,
  relatedStories = [],
  relatedProducts = [],
}: StoryDetailViewProps) {
  const province =
    typeof article.province === "object" && article.province !== null
      ? (article.province as Province)
      : null;

  const topicLabel = article.topic
    ? topicLabels[article.topic] || article.topic
    : "Câu chuyện OCOP";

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
    { label: "Câu chuyện OCOP", href: "/vi/cau-chuyen-ocop" },
    ...(article.topic
      ? [
          {
            label: topicLabel,
            href:
              article.topic === "CULTURE"
                ? "/vi/cau-chuyen-ocop/van-hoa-tinh-hoa-ban-dia"
                : article.topic === "REPORTAGE"
                  ? "/vi/cau-chuyen-ocop/phong-su-da-phuong-tien"
                  : article.topic === "JOURNEY"
                    ? "/vi/cau-chuyen-ocop/hanh-trinh-chu-the-ocop"
                    : undefined,
          },
        ]
      : []),
    { label: article.title },
  ];

  return (
    <article className="w-full bg-surface pb-16 relative">
      <JsonLd
        data={buildArticleJsonLd(article, `/vi/cau-chuyen-ocop/${article.slug}`)}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang chủ", url: "/vi" },
          { name: "Câu chuyện OCOP", url: "/vi/cau-chuyen-ocop" },
          { name: article.title, url: `/vi/cau-chuyen-ocop/${article.slug}` },
        ])}
      />
      <ReadingProgressClient />
      <StoriesSubNav />

      <EmagazineViewClient
        article={article}
        breadcrumbs={breadcrumbs}
        categoryLabel={topicLabel}
        magazineIssueLabel="Chuyên san Ký sự & Di sản OCOP"
        provinceName={province?.name}
        formattedDate={formattedDate}
        defaultFullBleed={Boolean(
          article.coverStyle === "FULL_BLEED" || article.isFeatured,
        )}
      >
        {article.content && Object.keys(article.content).length > 0 ? (
          <RichText content={article.content} />
        ) : article.excerpt ? (
          <div className="prose max-w-none text-on-surface-variant leading-relaxed text-base sm:text-lg space-y-4 font-body-md">
            <p>{article.excerpt}</p>
            <h2>1. Kết tinh trầm tích văn hóa &amp; tri thức bản địa</h2>
            <p>
              Mỗi sản phẩm OCOP không đơn thuần là một vật phẩm tiêu dùng, mà
              là kết tinh của một miền trầm tích văn hóa, một hành trình đẫm
              mồ hôi và khát vọng giữ nghề của những con người bình dị nơi
              thôn dã. Khi được cầm trên tay sản phẩm, người tiêu dùng cảm
              nhận được trọn vẹn hương vị của đất trời và tấm lòng thơm thảo
              của người làm ra nó.
            </p>
            <h2>2. Hành trình chuẩn hóa chất lượng vươn tầm quốc tế</h2>
            <p>
              Từ quy trình chọn lọc nguyên liệu khắt khe tại địa phương đến
              dây chuyền chế biến đạt chuẩn an toàn vệ sinh thực phẩm và bao
              bì truy xuất nguồn gốc thông minh, các chủ thể OCOP đang từng
              bước khẳng định vị thế của nông sản và thủ công mỹ nghệ Việt Nam
              trên bản đồ thương mại toàn cầu.
            </p>
          </div>
        ) : (
          <p className="text-on-surface-variant">
            Nội dung câu chuyện đang được cập nhật.
          </p>
        )}
      </EmagazineViewClient>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-surface-container">
            <div>
              <span className="font-label-md text-xs text-secondary font-bold uppercase tracking-wider block">
                SẢN PHẨM TRONG CÂU CHUYỆN
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-1">
                Sản phẩm tiêu biểu liên quan
              </h2>
            </div>
            <ActionArrowLink
              href="/vi/san-pham-ocop"
              label="Xem tất cả sản phẩm"
              icon="chevron_right"
              size="sm"
            />
          </div>

          <CardCarousel
            itemCount={relatedProducts.length}
            columns={4}
            alwaysCarousel
            showPageCounter={false}
          >
            {relatedProducts.map((p) => (
              <ProductCard key={p.id || p.slug} product={p} />
            ))}
          </CardCarousel>
        </section>
      )}

      {/* Related Stories Section */}
      {relatedStories.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-surface-container">
            <div>
              <span className="font-label-md text-xs text-secondary font-bold uppercase tracking-wider block">
                TIẾP TỤC HÀNH TRÌNH
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-1">
                Những câu chuyện đặc sắc khác
              </h2>
            </div>
            <ActionArrowLink
              href="/vi/cau-chuyen-ocop"
              label="Xem tất cả"
              icon="chevron_right"
              size="sm"
            />
          </div>

          <CardCarousel
            itemCount={relatedStories.length}
            columns={4}
            alwaysCarousel
            showPageCounter={false}
          >
            {relatedStories.map((s) => (
              <ArticleCard key={s.id || s.slug} article={s} />
            ))}
          </CardCarousel>
        </section>
      )}
    </article>
  );
}
export default StoryDetailView;
