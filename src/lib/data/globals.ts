import { getCached } from "@/lib/cache";
import { getPayloadClient } from "@/lib/payload";
import { type AppLocale } from "@/lib/i18n";
import { formatProvinceShortName } from "@/lib/province-utils";
import type { SiteSetting, Home, LandingPage, Province } from "@/payload-types";

const defaultSiteSettings: SiteSetting = {
  siteName: "Cổng thông tin điện tử OCOP Việt Nam",
  tagline:
    "Chuyên trang thông tin điện tử OCOP Việt Nam - Nơi tập trung, chia sẻ và lan tỏa câu chuyện, sản phẩm, và giá trị OCOP đến cộng đồng.",
  hotline: "024.3869.2173",
  contactEmail: "ocopvietnam2021@gmail.com",
  address: "Số 46 Tăng Bạt Hổ, phường Phạm Đình Hổ, quận Hai Bà Trưng, Hà Nội",
  socialLinks: [
    { platform: "Facebook", url: "https://www.facebook.com/ocopvietnam" },
    { platform: "YouTube", url: "https://www.youtube.com/@ocopvietnam" },
    { platform: "TikTok", url: "https://www.tiktok.com/@ocopvietnam" },
    { platform: "Zalo", url: "https://zalo.me/ocopvietnam" },
  ],
  editorialContact: {
    name: "Ban Biên Tập OCOP Việt Nam",
    email: "ocopvietnam2021@gmail.com",
    phone: "024.3869.2173",
    hours: "Thứ 2 - Thứ 6: 8:00 - 17:00 (GMT+7)",
  },
  footerNote: "© 2026 OCOP Việt Nam. Mọi quyền được bảo lưu.",
};

const defaultHome: Home = {
  layout: [
    {
      blockType: "hero",
      eyebrow: "CỔNG THÔNG TIN ĐIỆN TỬ OCOP VIỆT NAM",
      heading: "Tôn vinh tinh hoa làng nghề, nâng tầm nông sản Việt",
      subheading:
        "Hành trình kết nối hơn 10.000 sản phẩm OCOP đạt chuẩn từ 34 tỉnh, thành phố, vươn tầm thị trường quốc tế.",
      image: {
        id: "default-hero-img",
        filename: "anh_phong_canh.webp",
        alt: "Phong cảnh đồng quê Việt Nam",
      },
      primaryCta: {
        label: "Khám phá sản phẩm OCOP",
        href: "/vi/san-pham-ocop",
      },
      secondaryCta: { label: "Câu chuyện OCOP", href: "/vi/cau-chuyen-ocop" },
    },
    {
      blockType: "quickLinks",
      items: [
        {
          id: "ql-1",
          icon: "inventory_2",
          label: "Sản phẩm 5 sao",
          description: "Sản phẩm cấp quốc gia",
          href: "/vi/san-pham-ocop/san-pham-theo-sao?stars=5",
        },
        {
          id: "ql-2",
          icon: "public",
          label: "OCOP Hội nhập",
          description: "Xuất khẩu & Tiêu chuẩn quốc tế",
          href: "/vi/ocop-hoi-nhap",
        },
        {
          id: "ql-3",
          icon: "travel_explore",
          label: "Điểm đến du lịch",
          description: "Làng nghề & Du lịch trải nghiệm",
          href: "/vi/diem-den-du-lich",
        },
        {
          id: "ql-4",
          icon: "policy",
          label: "Chính sách & Cơ chế",
          description: "Văn bản quy phạm mới nhất",
          href: "/vi/tin-tuc-su-kien/chinh-sach-va-co-che",
        },
      ],
    },
    {
      blockType: "kpiStats",
      items: [
        {
          id: "kpi-1",
          value: "14.000+",
          label: "Sản phẩm OCOP 3 sao trở lên",
          note: "trên toàn quốc",
        },
        {
          id: "kpi-2",
          value: "7.800+",
          label: "Chủ thể OCOP",
          note: "HTX, doanh nghiệp, cơ sở",
        },
        {
          id: "kpi-3",
          value: "34",
          label: "Tỉnh, thành phố",
          note: "6 TP trực thuộc TW & 28 tỉnh",
        },
        {
          id: "kpi-4",
          value: "100%",
          label: "Minh bạch nguồn gốc",
          note: "được thẩm định chặt chẽ",
        },
      ],
    },
    {
      blockType: "featuredNews",
      heading: "Tin tức & Sự kiện tiêu điểm",
      mode: "auto",
      limit: 4,
    },
    {
      blockType: "featuredProducts",
      heading: "Sản phẩm OCOP tiêu biểu",
      mode: "auto",
      limit: 4,
    },
    {
      blockType: "featuredStories",
      heading: "Câu chuyện OCOP nổi bật",
      mode: "auto",
      limit: 3,
    },
    {
      blockType: "featuredDestinations",
      heading: "Điểm đến & Trải nghiệm sinh thái OCOP",
      mode: "auto",
      limit: 3,
    },
    {
      blockType: "integrationPillars",
      items: [
        {
          id: "ip-1",
          title: "Xuất khẩu & Thị trường quốc tế",
          description:
            "Mở rộng thị phần sang EU, Mỹ, Nhật Bản và các thị trường trọng điểm.",
          href: "/vi/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te",
        },
        {
          id: "ip-2",
          title: "Tiêu chuẩn & Chứng nhận quốc tế",
          description:
            "Định vị thương hiệu thông qua các chứng chỉ HACCP, ISO, GlobalGAP, Organic.",
          href: "/vi/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te",
        },
        {
          id: "ip-3",
          title: "Chuyển đổi số OCOP",
          description:
            "Thương mại điện tử, truy xuất nguồn gốc Blockchain và xúc tiến số.",
          href: "/vi/ocop-hoi-nhap/chuyen-doi-so-ocop",
        },
      ],
    },
    {
      blockType: "ctaBanner",
      heading: "Bạn là Chủ thể sản xuất OCOP?",
      text: "Đăng ký gửi hồ sơ, giới thiệu sản phẩm và tiếp cận các chương trình xúc tiến thương mại quốc gia ngay hôm nay.",
      cta: { label: "Gửi bài & Hồ sơ OCOP", href: "/vi/gui-bai-ho-so-ocop" },
    },
    {
      blockType: "richText",
      content: null,
    },
  ],
};

export async function getSiteSettings(
  locale: AppLocale = "vi",
): Promise<SiteSetting> {
  return getCached(
    ["site-settings", locale],
    ["site-settings"],
    async () => {
      const payload = await getPayloadClient();
      if (!payload) return defaultSiteSettings;

      try {
        const settings = await payload.findGlobal({
          slug: "site-settings",
          locale,
          overrideAccess: false,
        });
        return { ...defaultSiteSettings, ...(settings as SiteSetting) };
      } catch {
        return defaultSiteSettings;
      }
    },
    3600,
  );
}

export async function getHome(locale: AppLocale = "vi"): Promise<Home> {
  return getCached(
    ["home", locale],
    ["home", "articles", "products", "destinations"],
    async () => {
      const payload = await getPayloadClient();
      if (!payload) return defaultHome;

      try {
        const homeData = (await payload.findGlobal({
          slug: "home",
          locale,
          overrideAccess: false,
          depth: 2,
        })) as Home | null;
        if (homeData && homeData.layout && homeData.layout.length > 0) {
          return homeData;
        }
        return defaultHome;
      } catch {
        return defaultHome;
      }
    },
    3600,
  );
}

export async function getLandingPage(
  key: string,
  locale: AppLocale = "vi",
): Promise<LandingPage | null> {
  return getCached(
    ["landing-page-v2", key, locale],
    [`landing:${key}`],
    async () => {
      const payload = await getPayloadClient();
      if (!payload) return null;

      try {
        const res = await payload.find({
          collection: "landing-pages",
          where: {
            key: { equals: key },
            _status: { equals: "published" },
          },
          locale,
          overrideAccess: false,
          limit: 1,
        });
        return (res.docs[0] as LandingPage) || null;
      } catch {
        return null;
      }
    },
    3600,
  );
}

const defaultProvinces: Province[] = [
  // 6 Thành phố trực thuộc Trung ương
  { id: "p-hn", name: "Hà Nội", slug: "ha-noi", code: "HN", region: "BAC", sortOrder: 1 },
  { id: "p-hp", name: "Hải Phòng", slug: "hai-phong", code: "HP", region: "BAC", sortOrder: 2 },
  { id: "p-dn", name: "Đà Nẵng", slug: "da-nang", code: "DN", region: "TRUNG", sortOrder: 3 },
  { id: "p-hue", name: "Huế", slug: "hue", code: "HUE", region: "TRUNG", sortOrder: 4 },
  { id: "p-hcm", name: "Hồ Chí Minh", slug: "tp-hcm", code: "HCM", region: "NAM", sortOrder: 5 },
  { id: "p-ct", name: "Cần Thơ", slug: "can-tho", code: "CT", region: "NAM", sortOrder: 6 },
  // 28 Tỉnh
  { id: "p-cb", name: "Cao Bằng", slug: "cao-bang", code: "CB", region: "BAC", sortOrder: 7 },
  { id: "p-ls", name: "Lạng Sơn", slug: "lang-son", code: "LS", region: "BAC", sortOrder: 8 },
  { id: "p-tq", name: "Tuyên Quang", slug: "tuyen-quang", code: "TQ", region: "BAC", sortOrder: 9 },
  { id: "p-tn", name: "Thái Nguyên", slug: "thai-nguyen", code: "TN", region: "BAC", sortOrder: 10 },
  { id: "p-pt", name: "Phú Thọ", slug: "phu-tho", code: "PT", region: "BAC", sortOrder: 11 },
  { id: "p-bn", name: "Bắc Ninh", slug: "bac-ninh", code: "BN", region: "BAC", sortOrder: 12 },
  { id: "p-hy", name: "Hưng Yên", slug: "hung-yen", code: "HY", region: "BAC", sortOrder: 13 },
  { id: "p-nb", name: "Ninh Bình", slug: "ninh-binh", code: "NB", region: "BAC", sortOrder: 14 },
  { id: "p-lch", name: "Lai Châu", slug: "lai-chau", code: "LCH", region: "BAC", sortOrder: 15 },
  { id: "p-db", name: "Điện Biên", slug: "dien-bien", code: "DB", region: "BAC", sortOrder: 16 },
  { id: "p-sl", name: "Sơn La", slug: "son-la", code: "SL", region: "BAC", sortOrder: 17 },
  { id: "p-qn", name: "Quảng Ninh", slug: "quang-ninh", code: "QN", region: "BAC", sortOrder: 18 },
  { id: "p-lc", name: "Lào Cai", slug: "lao-cai", code: "LC", region: "BAC", sortOrder: 19 },
  { id: "p-th", name: "Thanh Hóa", slug: "thanh-hoa", code: "TH", region: "TRUNG", sortOrder: 20 },
  { id: "p-na", name: "Nghệ An", slug: "nghe-an", code: "NA", region: "TRUNG", sortOrder: 21 },
  { id: "p-ht", name: "Hà Tĩnh", slug: "ha-tinh", code: "HT", region: "TRUNG", sortOrder: 22 },
  { id: "p-qt", name: "Quảng Trị", slug: "quang-tri", code: "QT", region: "TRUNG", sortOrder: 23 },
  { id: "p-qng", name: "Quảng Ngãi", slug: "quang-ngai", code: "QNG", region: "TRUNG", sortOrder: 24 },
  { id: "p-gl", name: "Gia Lai", slug: "gia-lai", code: "GL", region: "TRUNG", sortOrder: 25 },
  { id: "p-kh", name: "Khánh Hòa", slug: "khanh-hoa", code: "KH", region: "TRUNG", sortOrder: 26 },
  { id: "p-ld", name: "Lâm Đồng", slug: "lam-dong", code: "LD", region: "TRUNG", sortOrder: 27 },
  { id: "p-dl", name: "Đắk Lắk", slug: "dak-lak", code: "DL", region: "TRUNG", sortOrder: 28 },
  { id: "p-dni", name: "Đồng Nai", slug: "dong-nai", code: "DNI", region: "NAM", sortOrder: 29 },
  { id: "p-tni", name: "Tây Ninh", slug: "tay-ninh", code: "TNI", region: "NAM", sortOrder: 30 },
  { id: "p-ag", name: "An Giang", slug: "an-giang", code: "AG", region: "NAM", sortOrder: 31 },
  { id: "p-dt", name: "Đồng Tháp", slug: "dong-thap", code: "DT", region: "NAM", sortOrder: 32 },
  { id: "p-vl", name: "Vĩnh Long", slug: "vinh-long", code: "VL", region: "NAM", sortOrder: 33 },
  { id: "p-cm", name: "Cà Mau", slug: "ca-mau", code: "CM", region: "NAM", sortOrder: 34 },
];

export async function listProvinces(): Promise<Province[]> {
  return getCached(
    ["provinces-db"],
    ["provinces"],
    async () => {
      const payload = await getPayloadClient();
      if (!payload) return defaultProvinces;

      try {
        const res = await payload.find({
          collection: "provinces",
          locale: "vi",
          overrideAccess: false,
          sort: "sortOrder",
          limit: 100,
        });
        const docs = (res.docs as Province[]) || [];
        const list = docs.length > 0 ? docs : defaultProvinces;
        return list.map((p) => ({
          ...p,
          name: formatProvinceShortName(p.name),
        }));
      } catch {
        return defaultProvinces;
      }
    },
    86400,
  );
}
