export type DocPathCollection =
  | "articles"
  | "events"
  | "legal-documents"
  | "products"
  | "producers"
  | "destinations"
  | "landing-pages";

export type PublicCollectionSlug = DocPathCollection;
export type ArticleKind = "NEWS" | "STORY" | "INTEGRATION";

export type LandingPageKey =
  | "news-landing"
  | "news-policy"
  | "news-trade"
  | "news-local"
  | "integration-overview"
  | "integration-export"
  | "integration-standards"
  | "integration-digital"
  | "products-landing"
  | "products-agri"
  | "products-herbal"
  | "products-craft"
  | "products-stars"
  | "producers-landing"
  | "stories-landing"
  | "stories-culture"
  | "stories-multimedia"
  | "stories-journey"
  | "destinations-landing"
  | "destinations-eco"
  | "destinations-craft"
  | "submission-page";

export const LANDING_PAGE_PATHS: Record<LandingPageKey, string> = {
  "news-landing": "/tin-tuc-su-kien",
  "news-policy": "/tin-tuc-su-kien/chinh-sach-va-co-che",
  "news-trade": "/tin-tuc-su-kien/xuc-tien-thuong-mai",
  "news-local": "/tin-tuc-su-kien/ocop-dia-phuong",
  "integration-overview": "/ocop-hoi-nhap",
  "integration-export": "/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te",
  "integration-standards": "/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te",
  "integration-digital": "/ocop-hoi-nhap/chuyen-doi-so-ocop",
  "products-landing": "/san-pham-ocop",
  "products-agri": "/san-pham-ocop/nong-san-va-thuc-pham",
  "products-herbal": "/san-pham-ocop/duoc-lieu-va-san-pham-suc-khoe",
  "products-craft": "/san-pham-ocop/thu-cong-my-nghe",
  "products-stars": "/san-pham-ocop/san-pham-theo-sao",
  "producers-landing": "/chu-the-ocop",
  "stories-landing": "/cau-chuyen-ocop",
  "stories-culture": "/cau-chuyen-ocop/van-hoa-tinh-hoa-ban-dia",
  "stories-multimedia": "/cau-chuyen-ocop/phong-su-da-phuong-tien",
  "stories-journey": "/cau-chuyen-ocop/hanh-trinh-chu-the-ocop",
  "destinations-landing": "/diem-den-du-lich",
  "destinations-eco": "/diem-den-du-lich/du-lich-sinh-thai-trai-nghiem-ocop",
  "destinations-craft": "/diem-den-du-lich/lang-nghe-truyen-thong",
  "submission-page": "/gui-bai-ho-so-ocop",
};

export interface DocPathDoc {
  slug?: string | null;
  kind?: string | null;
  key?: string | null;
}

export function getDocPath(
  collection: DocPathCollection,
  doc: DocPathDoc,
  locale = "vi",
): string {
  const prefix = `/${locale}`;

  switch (collection) {
    case "landing-pages": {
      if (doc.key && doc.key in LANDING_PAGE_PATHS) {
        return `${prefix}${LANDING_PAGE_PATHS[doc.key as LandingPageKey]}`;
      }
      return `${prefix}/`;
    }
    case "articles": {
      if (doc.kind === "NEWS") {
        return `${prefix}/tin-tuc-su-kien/tin-tuc/${doc.slug}`;
      }
      if (doc.kind === "STORY") {
        return `${prefix}/cau-chuyen-ocop/${doc.slug}`;
      }
      if (doc.kind === "INTEGRATION") {
        return `${prefix}/ocop-hoi-nhap/${doc.slug}`;
      }
      return `${prefix}/tin-tuc-su-kien/tin-tuc/${doc.slug}`;
    }
    case "events":
      return `${prefix}/tin-tuc-su-kien/su-kien/${doc.slug}`;
    case "legal-documents":
      return `${prefix}/tin-tuc-su-kien/chinh-sach-va-co-che/${doc.slug}`;
    case "products":
      return `${prefix}/san-pham-ocop/${doc.slug}`;
    case "producers":
      return `${prefix}/chu-the-ocop/${doc.slug}`;
    case "destinations":
      return `${prefix}/diem-den-du-lich/${doc.slug}`;
    default:
      return `${prefix}/`;
  }
}
