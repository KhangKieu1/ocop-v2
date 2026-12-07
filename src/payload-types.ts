export interface Media {
  id: string;
  alt?: string | null;
  caption?: string | null;
  credit?: string | null;
  filename: string;
  mimeType?: string | null;
  filesize?: number | null;
  width?: number | null;
  height?: number | null;
  url?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Province {
  id: string;
  name: string;
  slug: string;
  code: string;
  region: "BAC" | "TRUNG" | "NAM";
  sortOrder?: number | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  email: string;
  role: "admin" | "editor" | "contributor";
  fullName?: string | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SEOData {
  title?: string | null;
  description?: string | null;
  ogImage?: Media | string | null;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  kind: "NEWS" | "STORY" | "INTEGRATION";
  topic?: string | null;
  marketCode?: "EU" | "US" | "JAPAN" | "CHINA" | "HALAL" | null;
  _status?: "draft" | "published";
  publishedAt?: string | null;
  coverImage?: Media | string | null;
  coverStyle?: "CONTAINED" | "FULL_BLEED" | null;
  excerpt?: string | null;
  province?: Province | string | null;
  isFeatured?: boolean | null;
  isArchived?: boolean | null;
  readingMinutes?: number | null;
  videoUrl?: string | null;
  relatedProducts?: (Product | string | number)[] | null;
  content?: Record<string, unknown> | null;
  seo?: SEOData | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  category?: string | null;
  _status?: "draft" | "published";
  publishedAt?: string | null;
  startAt: string;
  endAt?: string | null;
  location?: string | null;
  locationName?: string | null;
  locationAddress?: string | null;
  registrationUrl?: string | null;
  isInternational?: boolean | null;
  coverImage?: Media | string | null;
  coverStyle?: "CONTAINED" | "FULL_BLEED" | null;
  excerpt?: string | null;
  content?: Record<string, unknown> | null;
  province?: Province | string | null;
  isFeatured?: boolean | null;
  isArchived?: boolean | null;
  agenda?:
    | Array<{
        time: string;
        title?: string | null;
        description?: string | null;
        activity?: string | null;
        id?: string;
      }>
    | {
        schedule?: Array<{ time: string; activity: string }>;
      }
    | null;
  seo?: SEOData | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface LegalDocument {
  id: string;
  title: string;
  slug: string;
  docNumber?: string | null;
  documentNumber?: string | null;
  docType?: string | null;
  docTypeLabel?: string | null;
  levelLabel?: string | null;
  signer?: string | null;
  issuingAuthority?: string | null;
  issuer?: string | null;
  excerpt?: string | null;
  level?: string | null;
  issuedDate?: string | null;
  effectiveDate?: string | null;
  pdfFile?: Media | string | null;
  file?: Media | string | null;
  province?: Province | string | null;
  _status?: "draft" | "published";
  isFeatured?: boolean | null;
  isArchived?: boolean | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Producer {
  id: string;
  name: string;
  title?: string | null;
  slug: string;
  producerCode?: string | null;
  type?: "COOPERATIVE" | "ENTERPRISE" | "HOUSEHOLD" | null;
  entityType?: "COOPERATIVE" | "ENTERPRISE" | "HOUSEHOLD" | null;
  establishedYear?: number | null;
  province?: Province | string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  contact?: {
    phone?: string | null;
    email?: string | null;
    website?: string | null;
    address?: string | null;
  } | null;
  avatar?: Media | string | null;
  logo?: Media | string | null;
  coverImage?: Media | string | null;
  bio?: string | null;
  excerpt?: string | null;
  description?: Record<string, unknown> | null;
  seo?: SEOData | null;
  _status?: "draft" | "published";
  isFeatured?: boolean | null;
  isArchived?: boolean | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  stars: 3 | 4 | 5;
  category:
    | "NONG_SAN_THUC_PHAM"
    | "DUOC_LIEU_SUC_KHOE"
    | "THU_CONG_MY_NGHE"
    | "KHAC";
  province?: Province | string | null;
  producer?: Producer | string | null;
  coverImage?: Media | string | null;
  images?: Array<{ media: Media | string; id?: string }> | null;
  gallery?: Array<{ image: Media | string; id?: string }> | null;
  productCode?: string | null;
  certificationYear?: number | null;
  ctaType?: "origin" | "contact" | null;
  specs?: Array<{ label: string; value: string; id?: string }> | null;
  isNationalTreasure?: boolean | null;
  latitude?: number | null;
  longitude?: number | null;
  excerpt?: string | null;
  description?: Record<string, unknown> | null;
  content?: Record<string, unknown> | null;
  _status?: "draft" | "published";
  isFeatured?: boolean | null;
  isArchived?: boolean | null;
  seo?: SEOData | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface Destination {
  id: string;
  title: string;
  slug: string;
  kind: "DESTINATION" | "CRAFT_VILLAGE" | "ECO_TOUR";
  province?: Province | string | null;
  coverImage?: Media | string | null;
  gallery?: Array<{ image?: Media | string; media?: Media | string; id?: string }> | null;
  latitude?: number | null;
  longitude?: number | null;
  excerpt?: string | null;
  content?: Record<string, unknown> | null;
  address?: string | null;
  // Craft village fields
  craftGroup?:
    | "GOM_SU"
    | "DET_MAY"
    | "MAY_TRE_DAN"
    | "DIEU_KHAC"
    | "KIM_HOAN"
    | "KHAC"
    | null;
  ageYears?: number | null;
  artisanCount?: number | null;
  isNationalHeritage?: boolean | null;
  // Eco tour fields
  ecosystem?:
    | "HIGHLAND_TEA_COFFEE"
    | "RIVER_GARDEN_DELTA"
    | "MEDICINAL_FOREST"
    | "COASTAL_ISLAND"
    | null;
  durationDays?: number | null;
  isFeaturedRoute?: boolean | null;
  itinerary?: Array<{
    day?: string | number | null;
    title?: string | null;
    description?: string | null;
    id?: string;
  }> | null;
  _status?: "draft" | "published";
  isFeatured?: boolean | null;
  seo?: SEOData | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface LandingPage {
  id: string;
  key: string;
  heading: string;
  intro?: string | null;
  heroImage?: Media | string | null;
  pinned?: Array<{
    relationTo: "articles" | "products" | "destinations" | "events";
    value: Article | Product | Destination | Event | string;
  }> | null;
  body?: Record<string, unknown> | null;
  seo?: SEOData | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdBannerSlot {
  image?: Media | string | null;
  mobileImage?: Media | string | null;
  title?: string | null;
}

export interface SiteSetting {
  id?: string;
  siteName?: string | null;
  tagline?: string | null;
  hotline?: string | null;
  contactEmail?: string | null;
  address?: string | null;
  socialLinks?: Array<{
    platform: string;
    url: string;
    id?: string;
  }> | null;
  editorialContact?: {
    name?: string | null;
    email?: string | null;
    phone?: string | null;
    hours?: string | null;
  } | null;
  announcement?: {
    enabled?: boolean | null;
    text?: string | null;
    link?: string | null;
  } | null;
  adBanners?: {
    enabled?: boolean | null;
    topBanner?: AdBannerSlot | null;
    bottomBanner?: AdBannerSlot | null;
    leftBanner?: AdBannerSlot | null;
    rightBanner?: AdBannerSlot | null;
  } | null;
  defaultOgImage?: Media | string | null;
  footerNote?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export type HeroBlock = {
  blockType: "hero";
  eyebrow?: string | null;
  heading: string;
  subheading?: string | null;
  image?: Media | string | null;
  primaryCta?: { label: string; href: string } | null;
  secondaryCta?: { label: string; href: string } | null;
};

export type QuickLinksBlock = {
  blockType: "quickLinks";
  items?: Array<{
    icon?: string | null;
    label: string;
    description?: string | null;
    href: string;
    id?: string;
  }> | null;
};

export type KpiStatsBlock = {
  blockType: "kpiStats";
  items?: Array<{
    value: string;
    label: string;
    note?: string | null;
    id?: string;
  }> | null;
};

export type FeaturedNewsBlock = {
  blockType: "featuredNews";
  heading?: string | null;
  mode?: "auto" | "pinned" | null;
  pinned?: Array<Article | string> | null;
  limit?: number | null;
};

export type FeaturedProductsBlock = {
  blockType: "featuredProducts";
  heading?: string | null;
  mode?: "auto" | "pinned" | null;
  pinned?: Array<Product | string> | null;
  limit?: number | null;
};

export type FeaturedStoriesBlock = {
  blockType: "featuredStories";
  heading?: string | null;
  mode?: "auto" | "pinned" | null;
  pinned?: Array<Article | string> | null;
  limit?: number | null;
};

export type FeaturedDestinationsBlock = {
  blockType: "featuredDestinations";
  heading?: string | null;
  mode?: "auto" | "pinned" | null;
  pinned?: Array<Destination | string> | null;
  limit?: number | null;
};

export type IntegrationPillarsBlock = {
  blockType: "integrationPillars";
  items?: Array<{
    title: string;
    description?: string | null;
    href: string;
    image?: Media | string | null;
    id?: string;
  }> | null;
};

export type CtaBannerBlock = {
  blockType: "ctaBanner";
  heading: string;
  text?: string | null;
  cta?: { label: string; href: string } | null;
  image?: Media | string | null;
};

export type RichTextBlock = {
  blockType: "richText";
  content?: Record<string, unknown> | null;
};

export type HomeBlock =
  | HeroBlock
  | QuickLinksBlock
  | KpiStatsBlock
  | FeaturedNewsBlock
  | FeaturedProductsBlock
  | FeaturedStoriesBlock
  | FeaturedDestinationsBlock
  | IntegrationPillarsBlock
  | CtaBannerBlock
  | RichTextBlock;

export interface Home {
  id?: string;
  layout?: HomeBlock[] | null;
  seo?: SEOData | null;
  createdAt?: string;
  updatedAt?: string;
}
