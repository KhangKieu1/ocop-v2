import React from "react";
import { RichText } from "@/components/ui/RichText";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { ProductCard } from "@/components/ui/ProductCard";
import { CardCarousel } from "@/components/ui/CardCarousel";
import { ActionArrowLink } from "@/components/ui/ActionArrowLink";
import { ReadingProgressClient } from "@/components/ui/ReadingProgressClient";
import { EmagazineViewClient } from "@/components/ui/EmagazineViewClient";
import { IntegrationSubNav } from "./IntegrationSubNav";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import type { Article, Product, Province } from "@/payload-types";

export interface IntegrationDetailViewProps {
  article: Article;
  relatedArticles?: Article[];
  relatedProducts?: Product[];
}

const topicLabels: Record<string, string> = {
  EXPORT_MARKET: "Xuất khẩu & Thị trường",
  STANDARDS: "Tiêu chuẩn & Chứng nhận",
  DIGITAL: "Chuyển đổi số OCOP",
};

export function IntegrationDetailView({
  article,
  relatedArticles = [],
  relatedProducts = [],
}: IntegrationDetailViewProps) {
  const province =
    typeof article.province === "object" && article.province !== null
      ? (article.province as Province)
      : null;

  const topicLabel = article.topic
    ? topicLabels[article.topic] || article.topic
    : "OCOP Hội nhập";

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
    { label: "OCOP Hội nhập", href: "/vi/ocop-hoi-nhap" },
    ...(article.topic
      ? [
          {
            label: topicLabel,
            href:
              article.topic === "EXPORT_MARKET"
                ? "/vi/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te"
                : article.topic === "STANDARDS"
                  ? "/vi/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te"
                  : article.topic === "DIGITAL"
                    ? "/vi/ocop-hoi-nhap/chuyen-doi-so-ocop"
                    : undefined,
          },
        ]
      : []),
    { label: article.title },
  ];

  return (
    <article className="w-full bg-surface pb-16">
      <JsonLd
        data={buildArticleJsonLd(article, `/vi/ocop-hoi-nhap/${article.slug}`)}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang chủ", url: "/vi" },
          { name: "OCOP Hội nhập", url: "/vi/ocop-hoi-nhap" },
          { name: article.title, url: `/vi/ocop-hoi-nhap/${article.slug}` },
        ])}
      />
      <ReadingProgressClient />
      <IntegrationSubNav />

      <EmagazineViewClient
        article={article}
        breadcrumbs={breadcrumbs}
        categoryLabel={topicLabel}
        magazineIssueLabel="Chuyên san Kinh tế & Hội nhập OCOP"
        provinceName={province?.name}
        formattedDate={formattedDate}
        defaultFullBleed={article.coverStyle === "FULL_BLEED"}
      >
        {article.content && Object.keys(article.content).length > 0 ? (
          <RichText content={article.content} />
        ) : article.excerpt ? (
          <div className="prose max-w-none text-on-surface-variant leading-relaxed text-base sm:text-lg space-y-4">
            <p>{article.excerpt}</p>
            <h2>1. Cơ hội từ các Hiệp định Thương mại Tự do (FTA)</h2>
            <p>
              Tiến trình hội nhập kinh tế quốc tế mở ra cơ hội to lớn cho các
              chủ thể OCOP tiếp cận chuỗi phân phối hiện đại. Tuy nhiên, để
              cạnh tranh sòng phẳng, doanh nghiệp và hợp tác xã cần chủ động
              nâng cao năng lực quản trị, chuẩn hóa hệ thống quản lý an toàn
              thực phẩm, đồng thời tận dụng hiệu quả các công cụ sở hữu trí
              tuệ để bảo vệ thương hiệu trên trường quốc tế.
            </p>
            <h2>2. Chuẩn hóa truy xuất nguồn gốc &amp; Chứng nhận quốc tế</h2>
            <p>
              Việc áp dụng đồng bộ nhật ký canh tác điện tử, mã vùng trồng và
              các chứng chỉ GlobalGAP, Organic, Halal giúp nông sản OCOP Việt
              Nam vượt qua các hàng rào kỹ thuật khắt khe tại Châu Âu, Hoa Kỳ
              và Nhật Bản.
            </p>
          </div>
        ) : (
          <p className="text-on-surface-variant">
            Nội dung bài viết đang được cập nhật.
          </p>
        )}
      </EmagazineViewClient>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-surface-container">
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
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-surface-container">
            <div>
              <span className="font-label-md text-xs text-primary font-bold uppercase tracking-wider block">
                TƯ LIỆU THAM KHẢO
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-1">
                Bài viết Hội nhập cùng chủ đề
              </h2>
            </div>
            <ActionArrowLink
              href="/vi/ocop-hoi-nhap"
              label="Xem tất cả"
              icon="chevron_right"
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
      )}
    </article>
  );
}
export default IntegrationDetailView;
