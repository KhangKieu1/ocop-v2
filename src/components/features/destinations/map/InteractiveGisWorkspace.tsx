"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import type { Destination, Media, Product, Province } from "@/payload-types";
import { useAppLocale } from "@/components/providers/LocaleProvider";
import { localizeHref, tr } from "@/lib/i18n";

export interface InteractiveGisWorkspaceProps {
  cmsProducts?: Product[];
  cmsDestinations?: Destination[];
}

type LayerType = "all" | "products" | "villages" | "destinations";
type RegionKey = "bac" | "trung" | "nam";

interface ProvinceFeatureProps {
  code: string;
  name: string;
  mergedCount?: number;
  center?: [number, number];
  bbox?: [number, number, number, number];
  isArchipelago?: boolean;
}

interface GeoFeature {
  type: string;
  id?: number | string;
  properties: ProvinceFeatureProps;
  geometry: {
    type: string;
    coordinates: unknown;
  };
}

interface GeoJsonCollection {
  type: string;
  features: GeoFeature[];
}

interface ProvinceMapItem {
  code: string;
  provinceName: string;
  layer: "products" | "villages" | "destinations";
  title: string;
  area: string;
  stars: number;
  lat: number;
  lng: number;
  isRep: boolean;
  img: string;
  detailHref?: string;
}

const REGION_BY_PROVINCE: Record<string, RegionKey> = {
  // Miền Bắc
  "ha-noi": "bac",
  "quang-ninh": "bac",
  "cao-bang": "bac",
  "lang-son": "bac",
  "lai-chau": "bac",
  "dien-bien": "bac",
  "son-la": "bac",
  "tuyen-quang": "bac",
  "lao-cai": "bac",
  "thai-nguyen": "bac",
  "phu-tho": "bac",
  "bac-ninh": "bac",
  "hung-yen": "bac",
  "hai-phong": "bac",
  "ninh-binh": "bac",
  // Miền Trung
  "thanh-hoa": "trung",
  "nghe-an": "trung",
  "ha-tinh": "trung",
  "quang-tri": "trung",
  hue: "trung",
  "da-nang": "trung",
  "quang-ngai": "trung",
  "gia-lai": "trung",
  "khanh-hoa": "trung",
  "lam-dong": "trung",
  "dak-lak": "trung",
  // Miền Nam
  "tp-hcm": "nam",
  "dong-nai": "nam",
  "tay-ninh": "nam",
  "can-tho": "nam",
  "vinh-long": "nam",
  "dong-thap": "nam",
  "ca-mau": "nam",
  "an-giang": "nam",
};

const REGION_COLORS: Record<
  RegionKey,
  { fill: string; stroke: string; name: string }
> = {
  bac: { fill: "#10b981", stroke: "#047857", name: "Miền Bắc" },
  trung: { fill: "#f59e0b", stroke: "#b45309", name: "Miền Trung" },
  nam: { fill: "#0ea5e9", stroke: "#0369a1", name: "Miền Nam" },
};

const ADMIN_UNIT_INFO: Record<
  string,
  {
    adminType: "city" | "province";
    officialName: string;
    mergedFrom: string | null;
  }
> = {
  // 6 Thành phố trực thuộc Trung ương
  "ha-noi": { adminType: "city", officialName: "Thành phố Hà Nội", mergedFrom: null },
  "hai-phong": { adminType: "city", officialName: "Thành phố Hải Phòng", mergedFrom: "Hải Phòng + Hải Dương" },
  "da-nang": { adminType: "city", officialName: "Thành phố Đà Nẵng", mergedFrom: "Đà Nẵng + Quảng Nam" },
  hue: { adminType: "city", officialName: "Thành phố Huế", mergedFrom: null },
  "tp-hcm": { adminType: "city", officialName: "Thành phố Hồ Chí Minh", mergedFrom: "TP.HCM + Bình Dương + Bà Rịa–Vũng Tàu" },
  "can-tho": { adminType: "city", officialName: "Thành phố Cần Thơ", mergedFrom: "Cần Thơ + Sóc Trăng + Hậu Giang" },
  // 28 Tỉnh
  "cao-bang": { adminType: "province", officialName: "Tỉnh Cao Bằng", mergedFrom: null },
  "lang-son": { adminType: "province", officialName: "Tỉnh Lạng Sơn", mergedFrom: null },
  "tuyen-quang": { adminType: "province", officialName: "Tỉnh Tuyên Quang", mergedFrom: "Tuyên Quang + Hà Giang" },
  "thai-nguyen": { adminType: "province", officialName: "Tỉnh Thái Nguyên", mergedFrom: "Thái Nguyên + Bắc Kạn" },
  "phu-tho": { adminType: "province", officialName: "Tỉnh Phú Thọ", mergedFrom: "Phú Thọ + Vĩnh Phúc + Hòa Bình" },
  "bac-ninh": { adminType: "province", officialName: "Tỉnh Bắc Ninh", mergedFrom: "Bắc Ninh + Bắc Giang" },
  "hung-yen": { adminType: "province", officialName: "Tỉnh Hưng Yên", mergedFrom: "Hưng Yên + Thái Bình" },
  "ninh-binh": { adminType: "province", officialName: "Tỉnh Ninh Bình", mergedFrom: "Ninh Bình + Hà Nam + Nam Định" },
  "thanh-hoa": { adminType: "province", officialName: "Tỉnh Thanh Hóa", mergedFrom: null },
  "nghe-an": { adminType: "province", officialName: "Tỉnh Nghệ An", mergedFrom: null },
  "ha-tinh": { adminType: "province", officialName: "Tỉnh Hà Tĩnh", mergedFrom: null },
  "quang-tri": { adminType: "province", officialName: "Tỉnh Quảng Trị", mergedFrom: "Quảng Trị + Quảng Bình" },
  "quang-ngai": { adminType: "province", officialName: "Tỉnh Quảng Ngãi", mergedFrom: "Quảng Ngãi + Kon Tum" },
  "gia-lai": { adminType: "province", officialName: "Tỉnh Gia Lai", mergedFrom: "Gia Lai + Bình Định" },
  "khanh-hoa": { adminType: "province", officialName: "Tỉnh Khánh Hòa", mergedFrom: "Khánh Hòa + Ninh Thuận" },
  "lam-dong": { adminType: "province", officialName: "Tỉnh Lâm Đồng", mergedFrom: "Lâm Đồng + Đắk Nông + Bình Thuận" },
  "dak-lak": { adminType: "province", officialName: "Tỉnh Đắk Lắk", mergedFrom: "Đắk Lắk + Phú Yên" },
  "dong-nai": { adminType: "province", officialName: "Tỉnh Đồng Nai", mergedFrom: "Đồng Nai + Bình Phước" },
  "tay-ninh": { adminType: "province", officialName: "Tỉnh Tây Ninh", mergedFrom: "Tây Ninh + Long An" },
  "an-giang": { adminType: "province", officialName: "Tỉnh An Giang", mergedFrom: "An Giang + Kiên Giang" },
  "dong-thap": { adminType: "province", officialName: "Tỉnh Đồng Tháp", mergedFrom: "Đồng Tháp + Tiền Giang" },
  "vinh-long": { adminType: "province", officialName: "Tỉnh Vĩnh Long", mergedFrom: "Vĩnh Long + Bến Tre + Trà Vinh" },
  "ca-mau": { adminType: "province", officialName: "Tỉnh Cà Mau", mergedFrom: "Cà Mau + Bạc Liêu" },
  "lai-chau": { adminType: "province", officialName: "Tỉnh Lai Châu", mergedFrom: null },
  "dien-bien": { adminType: "province", officialName: "Tỉnh Điện Biên", mergedFrom: null },
  "son-la": { adminType: "province", officialName: "Tỉnh Sơn La", mergedFrom: null },
  "quang-ninh": { adminType: "province", officialName: "Tỉnh Quảng Ninh", mergedFrom: null },
  "lao-cai": { adminType: "province", officialName: "Tỉnh Lào Cai", mergedFrom: "Lào Cai + Yên Bái" },
};

const REGIONAL_HUBS_LEVEL_0 = [
  {
    regionKey: "bac" as RegionKey,
    regionTitle: "MIỀN BẮC",
    cityCode: "ha-noi",
    cityName: "TP. Hà Nội",
    lat: 20.4,
    lng: 103.5,
    flyLat: 21.0285,
    flyLng: 105.8542,
    borderHex: "#059669",
    bgHex: "#047857",
    highlights: {
      all: "Gốm Bát Tràng • Lụa Vạn Phúc • Cốm Vòng",
      products: "Đặc sản: Cốm Làng Vòng, Chè sen Tây Hồ",
      villages: "Làng nghề: Gốm Bát Tràng, Lụa Vạn Phúc",
      destinations: "Điểm đến: Ba Vì, Làng cổ Đường Lâm",
    },
    img: "/anh_phong_canh.webp",
  },
  {
    regionKey: "trung" as RegionKey,
    regionTitle: "MIỀN TRUNG",
    cityCode: "hue",
    cityName: "TP. Huế",
    lat: 16.2,
    lng: 106.0,
    flyLat: 16.4637,
    flyLng: 107.5909,
    borderHex: "#d97706",
    bgHex: "#d97706",
    highlights: {
      all: "Trà Cung Đình • Hương Thủy Xuân • Tam Giang",
      products: "Đặc sản: Trà Cung Đình, Tinh dầu Tràm",
      villages: "Làng nghề: Hương Thủy Xuân, Hoa giấy",
      destinations: "Điểm đến: Tam Giang, Vườn QG Bạch Mã",
    },
    img: "/anh_phong_canh.webp",
  },
  {
    regionKey: "nam" as RegionKey,
    regionTitle: "MIỀN NAM",
    cityCode: "tp-hcm",
    cityName: "TP. Hồ Chí Minh",
    lat: 10.3,
    lng: 104.4,
    flyLat: 10.7769,
    flyLng: 106.7009,
    borderHex: "#0284c7",
    bgHex: "#0284c7",
    highlights: {
      all: "Yến Cần Giờ • Sơn mài Bình Dương • Rừng Sác",
      products: "Đặc sản: Tổ yến Cần Giờ, Mật dừa nước",
      villages: "Làng nghề: Sơn mài Tương Bình Hiệp",
      destinations: "Điểm đến: Rừng ngập mặn Cần Giờ",
    },
    img: "/anh_phong_canh.webp",
  },
];

const CUSTOM_PROVINCE_DATA: Record<
  string,
  Array<{
    layer: "products" | "villages" | "destinations";
    title: string;
    area: string;
    stars: number;
    dLat: number;
    dLng: number;
    isRep: boolean;
    img: string;
  }>
> = {
  "ha-noi": [
    {
      layer: "products",
      title: "Gốm sứ Bát Tràng",
      area: "Gia Lâm",
      stars: 5,
      dLat: -0.02,
      dLng: 0.18,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "villages",
      title: "Làng lụa Vạn Phúc",
      area: "Hà Đông",
      stars: 5,
      dLat: -0.05,
      dLng: 0.05,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "destinations",
      title: "Du lịch sinh thái Ba Vì",
      area: "Ba Vì",
      stars: 5,
      dLat: 0.12,
      dLng: -0.22,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "products",
      title: "Cốm Làng Vòng",
      area: "Cầu Giấy",
      stars: 4,
      dLat: 0.08,
      dLng: 0.1,
      isRep: false,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "villages",
      title: "Làng hương Quảng Phú Cầu",
      area: "Ứng Hòa",
      stars: 4,
      dLat: -0.18,
      dLng: 0.08,
      isRep: false,
      img: "/anh_phong_canh.webp",
    },
  ],
  "phu-tho": [
    {
      layer: "products",
      title: "Thịt chua Thanh Sơn",
      area: "Thanh Sơn",
      stars: 5,
      dLat: -0.08,
      dLng: -0.1,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "villages",
      title: "Làng nón lá Gia Thanh",
      area: "Phù Ninh",
      stars: 4,
      dLat: 0.12,
      dLng: 0.08,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "destinations",
      title: "Vườn Quốc gia Xuân Sơn",
      area: "Tân Sơn",
      stars: 5,
      dLat: -0.04,
      dLng: -0.25,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "products",
      title: "Bưởi Đoan Hùng",
      area: "Đoan Hùng",
      stars: 5,
      dLat: 0.25,
      dLng: 0.02,
      isRep: false,
      img: "/anh_phong_canh.webp",
    },
  ],
  "quang-ninh": [
    {
      layer: "products",
      title: "Chả mực Hạ Long",
      area: "Hạ Long",
      stars: 5,
      dLat: -0.18,
      dLng: -0.15,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "villages",
      title: "Làng gốm Đông Triều",
      area: "Đông Triều",
      stars: 4,
      dLat: -0.08,
      dLng: -0.45,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "destinations",
      title: "Khu sinh thái Yên Tử",
      area: "Uông Bí",
      stars: 5,
      dLat: -0.02,
      dLng: -0.35,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "products",
      title: "Trà hoa vàng Ba Chẽ",
      area: "Ba Chẽ",
      stars: 5,
      dLat: 0.12,
      dLng: 0.05,
      isRep: false,
      img: "/anh_phong_canh.webp",
    },
  ],
  hue: [
    {
      layer: "products",
      title: "Trà Cung Đình Huế",
      area: "Phú Xuân",
      stars: 5,
      dLat: 0.06,
      dLng: -0.04,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "villages",
      title: "Làng hương Thủy Xuân",
      area: "Thủy Xuân",
      stars: 5,
      dLat: -0.05,
      dLng: -0.08,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "destinations",
      title: "Sinh thái Đầm phá Tam Giang",
      area: "Quảng Điền",
      stars: 5,
      dLat: 0.16,
      dLng: -0.02,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "villages",
      title: "Làng hoa giấy Thanh Tiên",
      area: "Phú Vang",
      stars: 4,
      dLat: 0.11,
      dLng: 0.06,
      isRep: false,
      img: "/anh_phong_canh.webp",
    },
  ],
  "tp-hcm": [
    {
      layer: "products",
      title: "Yến sào Cần Giờ",
      area: "Cần Giờ",
      stars: 5,
      dLat: -0.25,
      dLng: 0.15,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "villages",
      title: "Làng sơn mài Tương Bình Hiệp",
      area: "Thủ Dầu Một",
      stars: 5,
      dLat: 0.18,
      dLng: -0.05,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "destinations",
      title: "Khu sinh quyển Rừng Sác",
      area: "Cần Giờ",
      stars: 5,
      dLat: -0.18,
      dLng: 0.22,
      isRep: true,
      img: "/anh_phong_canh.webp",
    },
    {
      layer: "villages",
      title: "Làng gốm Lái Thiêu",
      area: "Thuận An",
      stars: 5,
      dLat: 0.1,
      dLng: 0.02,
      isRep: false,
      img: "/anh_phong_canh.webp",
    },
  ],
};

const LAYER_BADGE: Record<
  "products" | "villages" | "destinations",
  { label: string; bgHex: string; borderHex: string }
> = {
  products: {
    label: "Đặc sản OCOP",
    bgHex: "#d97706",
    borderHex: "#d97706",
  },
  villages: {
    label: "Làng nghề",
    bgHex: "#ea580c",
    borderHex: "#ea580c",
  },
  destinations: {
    label: "Điểm đến",
    bgHex: "#059669",
    borderHex: "#059669",
  },
};

const LEGACY_PROVINCE_SLUG_MAP: Record<string, string> = {
  "tp-ho-chi-minh": "tp-hcm",
  "ho-chi-minh": "tp-hcm",
  "thua-thien-hue": "hue",
  "hai-duong": "hai-phong",
  "quang-nam": "da-nang",
  "binh-duong": "tp-hcm",
  "ba-ria-vung-tau": "tp-hcm",
  "br-vt": "tp-hcm",
  "soc-trang": "can-tho",
  "hau-giang": "can-tho",
  "ha-giang": "tuyen-quang",
  "bac-kan": "thai-nguyen",
  "vinh-phuc": "phu-tho",
  "hoa-binh": "phu-tho",
  "bac-giang": "bac-ninh",
  "thai-binh": "hung-yen",
  "ha-nam": "ninh-binh",
  "nam-dinh": "ninh-binh",
  "quang-binh": "quang-tri",
  "kon-tum": "quang-ngai",
  "binh-dinh": "gia-lai",
  "ninh-thuan": "khanh-hoa",
  "dak-nong": "lam-dong",
  "binh-thuan": "lam-dong",
  "phu-yen": "dak-lak",
  "binh-phuoc": "dong-nai",
  "long-an": "tay-ninh",
  "kien-giang": "an-giang",
  "tien-giang": "dong-thap",
  "ben-tre": "vinh-long",
  "tra-vinh": "vinh-long",
  "bac-lieu": "ca-mau",
  "yen-bai": "lao-cai",
};

function extractProvinceSlug(prov?: Province | string | null): string | null {
  if (!prov) return null;
  if (typeof prov === "object" && "slug" in prov && prov.slug) {
    return LEGACY_PROVINCE_SLUG_MAP[prov.slug] || prov.slug;
  }
  return null;
}

function extractMediaUrl(media?: Media | string | null): string {
  if (!media) return "/anh_phong_canh.webp";
  if (typeof media === "string") return media;
  if (media.url) return media.url;
  if (media.filename) {
    return media.filename.startsWith("/")
      ? media.filename
      : `/${media.filename}`;
  }
  return "/anh_phong_canh.webp";
}

export function InteractiveGisWorkspace({
  cmsProducts = [],
  cmsDestinations = [],
}: InteractiveGisWorkspaceProps = {}) {
  const locale = useAppLocale();
  const isEn = locale === "en";
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const geojsonLayerRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const provinceLabelsLayerRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersLayerRef = useRef<any>(null);

  const [geoData, setGeoData] = useState<GeoJsonCollection | null>(null);
  const [itemsByProvince, setItemsByProvince] = useState<
    Record<string, ProvinceMapItem[]>
  >({});
  const [activeLayer, setActiveLayer] = useState<LayerType>("all");
  const [selectedProvince, setSelectedProvince] =
    useState<ProvinceFeatureProps>({
      code: "ha-noi",
      name: "TP. Hà Nội",
    });
  const [zoomIndicator, setZoomIndicator] = useState<string>(
    isEn
      ? "Level 0 (Overview): 3 Regional Hubs (Hanoi • Hue • Ho Chi Minh City)"
      : "Mức 0 (Xa nhất): Đại diện 3 Miền (Hà Nội • Huế • TP.HCM)",
  );
  const [leafletReady, setLeafletReady] = useState<boolean>(false);

  const activeLayerRef = useRef<LayerType>(activeLayer);
  activeLayerRef.current = activeLayer;

  const selectedCodeRef = useRef<string>(selectedProvince.code);
  selectedCodeRef.current = selectedProvince.code;

  const itemsByProvinceRef = useRef<Record<string, ProvinceMapItem[]>>(
    itemsByProvince,
  );
  itemsByProvinceRef.current = itemsByProvince;

  const geoDataRef = useRef<GeoJsonCollection | null>(geoData);
  geoDataRef.current = geoData;

  // 1. Load Leaflet CSS & Script
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!document.getElementById("ocop-leaflet-css")) {
      const link = document.createElement("link");
      link.id = "ocop-leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((window as any).L) {
      setLeafletReady(true);
      return;
    }

    const existingScript = document.getElementById("ocop-leaflet-js");
    if (existingScript) {
      existingScript.addEventListener("load", () => setLeafletReady(true));
      return;
    }

    const script = document.createElement("script");
    script.id = "ocop-leaflet-js";
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = () => setLeafletReady(true);
    document.body.appendChild(script);
  }, []);

  // 2. Fetch GeoJSON 34 Provinces + 2 Archipelagos & merge CMS data
  useEffect(() => {
    fetch("/api/vn-34-provinces")
      .then((res) => res.json())
      .then((data: GeoJsonCollection) => {
        if (!data || !Array.isArray(data.features)) return;
        const generated: Record<string, ProvinceMapItem[]> = {};

        data.features.forEach((f) => {
          const { code, name, center, isArchipelago } = f.properties;
          if (isArchipelago || !center) return;
          const [cLng, cLat] = center;
          const shortName = name.replace("TP. ", "");

          const dynamicItems: ProvinceMapItem[] = [];

          const provProducts = cmsProducts.filter(
            (p) => extractProvinceSlug(p.province) === code,
          );
          provProducts.forEach((p, idx) => {
            const offsetLat = ((idx % 3) - 1) * 0.05 + 0.03;
            const offsetLng = (Math.floor(idx / 3) - 0.5) * 0.06 - 0.04;
            dynamicItems.push({
              code,
              provinceName: name,
              layer: "products",
              title: p.title,
              area: shortName,
              stars: p.stars || 4,
              lat:
                typeof p.latitude === "number" ? p.latitude : cLat + offsetLat,
              lng:
                typeof p.longitude === "number"
                  ? p.longitude
                  : cLng + offsetLng,
              isRep: idx === 0,
              img: extractMediaUrl(p.coverImage),
              detailHref: `/vi/san-pham-ocop/${p.slug}`,
            });
          });

          const provDestinations = cmsDestinations.filter(
            (d) => extractProvinceSlug(d.province) === code,
          );
          provDestinations.forEach((d, idx) => {
            const isVillage = d.kind === "CRAFT_VILLAGE";
            const offsetLat = ((idx % 3) - 1) * 0.06 - 0.04;
            const offsetLng = (Math.floor(idx / 3) + 0.5) * 0.06 + 0.04;
            dynamicItems.push({
              code,
              provinceName: name,
              layer: isVillage ? "villages" : "destinations",
              title: d.title,
              area: d.address || shortName,
              stars: 5,
              lat:
                typeof d.latitude === "number" ? d.latitude : cLat + offsetLat,
              lng:
                typeof d.longitude === "number"
                  ? d.longitude
                  : cLng + offsetLng,
              isRep: idx === 0,
              img: extractMediaUrl(d.coverImage),
              detailHref: `/vi/diem-den-du-lich/${d.slug}`,
            });
          });

          const fallbackItems: ProvinceMapItem[] = CUSTOM_PROVINCE_DATA[code]
            ? CUSTOM_PROVINCE_DATA[code].map((item) => ({
                ...item,
                code,
                provinceName: name,
                lat: cLat + item.dLat,
                lng: cLng + item.dLng,
              }))
            : [
                {
                  code,
                  provinceName: name,
                  layer: "products",
                  title: `Đặc sản Trà & Nông sản ${shortName}`,
                  area: `Khu vực Trung tâm ${shortName}`,
                  stars: 5,
                  lat: cLat + 0.06,
                  lng: cLng - 0.07,
                  isRep: true,
                  img: "/anh_phong_canh.webp",
                },
                {
                  code,
                  provinceName: name,
                  layer: "villages",
                  title: `Làng nghề thủ công ${shortName}`,
                  area: `Khu vực Phía Đông ${shortName}`,
                  stars: 4,
                  lat: cLat - 0.07,
                  lng: cLng + 0.08,
                  isRep: true,
                  img: "/anh_phong_canh.webp",
                },
                {
                  code,
                  provinceName: name,
                  layer: "destinations",
                  title: `Khu du lịch sinh thái ${shortName}`,
                  area: `Khu vực Phía Tây ${shortName}`,
                  stars: 5,
                  lat: cLat + 0.08,
                  lng: cLng + 0.09,
                  isRep: true,
                  img: "/anh_phong_canh.webp",
                },
              ];

          const existingTitles = new Set(
            dynamicItems.map((d) => d.title.toLowerCase()),
          );
          generated[code] = [
            ...dynamicItems,
            ...fallbackItems.filter(
              (fb) => !existingTitles.has(fb.title.toLowerCase()),
            ),
          ];
        });

        setItemsByProvince(generated);
        setGeoData(data);
      })
      .catch((err) => {
        console.error("Lỗi đọc dữ liệu /api/vn-34-provinces:", err);
      });
  }, [cmsProducts, cmsDestinations]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getPolygonStyle = useCallback((feature: any) => {
    const map = mapInstanceRef.current;
    const z = map ? map.getZoom() : 5.5;
    const code = feature?.properties?.code || "ha-noi";
    const regionKey = REGION_BY_PROVINCE[code] || "bac";
    const regionColor = REGION_COLORS[regionKey];
    const isSelected = selectedCodeRef.current === code;

    if (z <= 6.0) {
      return {
        fillColor: isSelected ? "#012d1d" : regionColor.fill,
        fillOpacity: isSelected ? 0.78 : 0.42,
        color: isSelected ? "#c89b3c" : "#ffffff",
        weight: isSelected ? 2.0 : 1.0,
      };
    } else if (z <= 7.0) {
      return {
        fillColor: isSelected ? "#012d1d" : regionColor.fill,
        fillOpacity: isSelected ? 0.65 : 0.35,
        color: isSelected ? "#c89b3c" : "#0f766e",
        weight: isSelected ? 2.5 : 1.3,
      };
    }
    return {
      fillColor: isSelected ? "#10b981" : regionColor.fill,
      fillOpacity: isSelected ? 0.4 : 0.25,
      color: isSelected ? "#012d1d" : "#0f766e",
      weight: isSelected ? 3.2 : 1.8,
      dashArray: isSelected ? "" : "4, 2",
    };
  }, []);

  // Logic 4 cấp độ Zoom theo đúng kịch bản ban đầu
  const updateMapByZoomLevel = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const L = typeof window !== "undefined" ? (window as any).L : null;
    const map = mapInstanceRef.current;
    const rawGeoData = geoDataRef.current;
    const allGenerated = itemsByProvinceRef.current;
    const currentLayer = activeLayerRef.current;

    if (
      !L ||
      !map ||
      !rawGeoData ||
      !provinceLabelsLayerRef.current ||
      !markersLayerRef.current
    ) {
      return;
    }

    provinceLabelsLayerRef.current.clearLayers();
    markersLayerRef.current.clearLayers();
    if (geojsonLayerRef.current) {
      geojsonLayerRef.current.setStyle(getPolygonStyle);
    }

    const z = map.getZoom();

    const getSingleRep = (code: string) => {
      const list = allGenerated[code] || [];
      if (currentLayer === "all") {
        return list.find((i) => i.isRep && i.layer === "products") || list[0];
      }
      return (
        list.find((i) => i.layer === currentLayer && i.isRep) ||
        list.find((i) => i.layer === currentLayer)
      );
    };

    const getDetailed = (code: string) => {
      const list = allGenerated[code] || [];
      if (currentLayer === "all") return list;
      return list.filter((i) => i.layer === currentLayer);
    };

    // =========================================================================
    // MỨC 0 (Zoom <= 6.0): ĐẠI DIỆN 3 MIỀN (HÀ NỘI - HUẾ - TP.HCM)
    // =========================================================================
    if (z <= 6.0) {
      setZoomIndicator(
        isEn
          ? `Level 0 (Zoom ${z}): 3-Region Overview — Hanoi • Hue • Ho Chi Minh City`
          : `Mức 0 (Zoom ${z}): Tổng quan 3 Miền — Đại diện Hà Nội • Huế • TP.HCM`,
      );

      REGIONAL_HUBS_LEVEL_0.forEach((hub) => {
        const desc = hub.highlights[currentLayer] || hub.highlights.all;
        const regionLabel = isEn
          ? hub.regionKey === "bac"
            ? "NORTH"
            : hub.regionKey === "trung"
              ? "CENTRAL"
              : "SOUTH"
          : hub.regionTitle;
        const html = `
          <div class="ocop-map-card" style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,0.97);padding:6px 10px 6px 6px;border-radius:12px;box-shadow:0 8px 20px rgba(1,45,29,0.14);border:2px solid ${hub.borderHex};width:218px;box-sizing:border-box;">
            <img src="${hub.img}" style="width:32px;height:32px;border-radius:8px;object-fit:cover;flex-shrink:0;border:1px solid #e2e8f0;" />
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
                <span style="font-size:8.5px;font-weight:800;color:#fff;padding:1px 6px;border-radius:999px;background:${hub.bgHex};">${regionLabel}</span>
                <span style="font-size:10.5px;font-weight:800;color:#012d1d;white-space:nowrap;">${hub.cityName}</span>
              </div>
              <div style="font-size:9.5px;font-weight:500;color:#475569;margin-top:2px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${desc}</div>
            </div>
          </div>
        `;
        const icon = L.divIcon({
          className: "",
          html,
          iconSize: [218, 48],
          iconAnchor: [218, 24],
        });
        L.marker([hub.lat, hub.lng], { icon })
          .on("click", () => {
            selectedCodeRef.current = hub.cityCode;
            setSelectedProvince({
              code: hub.cityCode,
              name: hub.cityName,
            });
            map.flyTo([hub.flyLat, hub.flyLng], 8.0, { duration: 0.85 });
          })
          .addTo(markersLayerRef.current);
      });
      return;
    }

    // =========================================================================
    // MỨC 1.5 (Zoom 6.5 - 7.0): RANH GIỚI & TÊN 34 TỈNH/THÀNH
    // =========================================================================
    if (z > 6.0 && z <= 7.0) {
      setZoomIndicator(
        isEn
          ? `Level 1.5 (Zoom ${z}): Administrative Boundaries & 34 Provinces`
          : `Mức 1.5 (Zoom ${z}): Ranh giới & Tên 34 Tỉnh/Thành phố`,
      );

      rawGeoData.features.forEach((f) => {
        const { code, name, center, isArchipelago } = f.properties;
        if (isArchipelago || !center) return;
        const html = `
          <div class="ocop-map-card" style="background:rgba(255,255,255,0.94);color:#012d1d;padding:2px 10px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,0.12);border:1px solid #cbd5e1;font-size:11px;font-weight:700;white-space:nowrap;width:max-content;">
            ${name.replace("TP. ", "")}
          </div>
        `;
        const icon = L.divIcon({
          className: "",
          html,
          iconSize: [90, 22],
          iconAnchor: [45, 11],
        });
        L.marker([center[1], center[0]], { icon })
          .on("click", () => {
            selectedCodeRef.current = code;
            setSelectedProvince(f.properties);
            map.flyTo([center[1], center[0]], 8.0, { duration: 0.8 });
          })
          .addTo(provinceLabelsLayerRef.current);
      });
      return;
    }

    // =========================================================================
    // MỨC 2 (Zoom 7.5 - 8.5): TÊN TỈNH + 1 ĐẠI DIỆN DUY NHẤT MỖI TỈNH
    // =========================================================================
    if (z > 7.0 && z < 9.0) {
      setZoomIndicator(
        isEn
          ? `Level 2 (Zoom ${z}): Province Names + 1 Representative Highlight Each`
          : `Mức 2 (Zoom ${z}): Tên Tỉnh + 1 Đặc sản / Làng nghề đại diện mỗi tỉnh`,
      );

      rawGeoData.features.forEach((f) => {
        const { code, name, center, isArchipelago } = f.properties;
        if (isArchipelago || !center) return;
        const rep = getSingleRep(code);
        if (!rep) return;
        const badge = LAYER_BADGE[rep.layer];
        const badgeLabel = tr(badge.label, locale);

        const html = `
          <div style="display:flex;flex-direction:column;align-items:center;width:max-content;">
            <div class="ocop-province-title-label" style="font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:#012d1d;margin-bottom:3px;">
              ${name}
            </div>
            <div class="ocop-map-card" style="display:flex;align-items:center;gap:8px;background:#ffffff;padding:5px 12px 5px 5px;border-radius:999px;box-shadow:0 8px 20px rgba(0,0,0,0.14);border:2px solid ${badge.borderHex};">
              <img src="${rep.img}" style="width:30px;height:30px;border-radius:999px;object-fit:cover;border:1px solid #e2e8f0;" />
              <div style="line-height:1.2;">
                <span style="font-size:9px;font-weight:700;color:#fff;padding:1px 6px;border-radius:999px;background:${badge.bgHex};">${badgeLabel}</span>
                <div style="font-size:11.5px;font-weight:700;color:#1e293b;max-width:145px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;">${rep.title}</div>
              </div>
            </div>
          </div>
        `;
        const icon = L.divIcon({
          className: "",
          html,
          iconSize: [195, 62],
          iconAnchor: [97, 31],
        });
        L.marker([center[1], center[0]], { icon })
          .on("click", () => {
            selectedCodeRef.current = code;
            setSelectedProvince(f.properties);
            map.flyTo([center[1], center[0]], 9.5, { duration: 0.8 });
          })
          .addTo(markersLayerRef.current);
      });
      return;
    }

    // =========================================================================
    // MỨC 3 (Zoom >= 9.0): TÊN TỈNH CỐ ĐỊNH + BUNG NHIỀU ĐIỂM THEO KHU VỰC
    // =========================================================================
    setZoomIndicator(
      isEn
        ? `Level 3 (Zoom ${z}): Detailed Specialties & Craft Villages by Area`
        : `Mức 3 (Zoom ${z}): Chi tiết Đặc sản & Làng nghề theo từng khu vực trong Tỉnh`,
    );

    const bounds = map.getBounds();

    rawGeoData.features.forEach((f) => {
      const { code, name, center, isArchipelago } = f.properties;
      if (isArchipelago || !center) return;
      if (!bounds.pad(0.35).contains([center[1], center[0]])) return;

      const provinceTitleHtml = `
        <div class="ocop-province-title-label" style="text-align:center;width:max-content;">
          <div style="font-size:12.5px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:#012d1d;background:rgba(255,255,255,0.9);padding:2px 12px;border-radius:999px;border:1px solid rgba(4,120,87,0.4);box-shadow:0 2px 6px rgba(0,0,0,0.08);">
            ${name}
          </div>
        </div>
      `;
      L.marker([center[1], center[0]], {
        icon: L.divIcon({
          className: "",
          html: provinceTitleHtml,
          iconSize: [140, 28],
          iconAnchor: [70, 14],
        }),
        interactive: false,
      }).addTo(provinceLabelsLayerRef.current);

      const items = getDetailed(code);
      items.forEach((item) => {
        const badge = LAYER_BADGE[item.layer];
        const badgeLabel = tr(badge.label, locale);
        const itemHtml = `
          <div class="ocop-map-card" style="display:flex;align-items:center;gap:10px;background:#fff;padding:6px 12px 6px 6px;border-radius:12px;box-shadow:0 6px 16px rgba(0,0,0,0.12);border:2px solid ${badge.borderHex};width:max-content;">
            <img src="${item.img}" style="width:38px;height:38px;border-radius:8px;object-fit:cover;flex-shrink:0;" />
            <div style="line-height:1.25;">
              <div style="display:flex;align-items:center;gap:4px;">
                <span style="font-size:9px;font-weight:700;color:#fff;padding:1px 6px;border-radius:4px;background:${badge.bgHex};">${badgeLabel}</span>
                <span style="font-size:10px;font-weight:600;color:#64748b;">• ${item.area}</span>
              </div>
              <div style="font-size:12px;font-weight:700;color:#1e293b;margin-top:2px;">${item.title}</div>
              <div style="font-size:10px;color:#f59e0b;font-weight:700;">${"★".repeat(item.stars)} OCOP</div>
            </div>
          </div>
        `;
        const icon = L.divIcon({
          className: "",
          html: itemHtml,
          iconSize: [215, 52],
          iconAnchor: [107, 26],
        });
        L.marker([item.lat, item.lng], { icon })
          .on("click", () => {
            selectedCodeRef.current = code;
            setSelectedProvince(f.properties);
          })
          .addTo(markersLayerRef.current);
      });
    });
  }, [getPolygonStyle, isEn, locale]);

  // 3. Initialize Standalone Vietnam Map (No Foreign Countries + Full 4-Level Zoom + 2 Archipelagos)
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const L = typeof window !== "undefined" ? (window as any).L : null;
    if (!leafletReady || !L || !mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const vietnamBounds = L.latLngBounds([7.5, 95.5], [24.2, 118.5]);
      const map = L.map(mapContainerRef.current, {
        center: [16.0, 107.8],
        zoom: 5.5,
        minZoom: 5.5,
        maxZoom: 12.5,
        maxBounds: vietnamBounds,
        maxBoundsViscosity: 1.0,
        bounceAtZoomLimits: false,
        zoomSnap: 0.25,
        zoomDelta: 0.5,
        zoomAnimation: true,
        fadeAnimation: true,
        markerZoomAnimation: true,
        wheelDebounceTime: 60,
        wheelPxPerZoomLevel: 90,
        attributionControl: false,
      });

      provinceLabelsLayerRef.current = L.layerGroup().addTo(map);
      markersLayerRef.current = L.layerGroup().addTo(map);

      map.on("zoomend moveend", () => {
        updateMapByZoomLevel();
      });

      mapInstanceRef.current = map;
    }

    if (geoData && mapInstanceRef.current) {
      if (geojsonLayerRef.current) {
        mapInstanceRef.current.removeLayer(geojsonLayerRef.current);
      }

      geojsonLayerRef.current = L.geoJSON(geoData, {
        style: getPolygonStyle,
        // Vẽ 2 Quần đảo Hoàng Sa & Trường Sa trang trọng
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        pointToLayer: (feature: any, latlng: any) => {
          const isHoangSa = feature?.properties?.code === "hoang-sa";
          const labelTitle = isHoangSa
            ? isEn
              ? "Hoang Sa (Paracel) Islands"
              : "Quần đảo Hoàng Sa"
            : isEn
              ? "Truong Sa (Spratly) Islands"
              : "Quần đảo Trường Sa";
          const subTitle = isHoangSa
            ? isEn
              ? "(Da Nang City)"
              : "(TP. Đà Nẵng)"
            : isEn
              ? "(Khanh Hoa Province)"
              : "(Tỉnh Khánh Hòa)";

          const html = `
            <div style="display:flex;flex-direction:column;align-items:center;width:max-content;pointer-events:none;">
              <div style="display:flex;align-items:center;gap:3px;margin-bottom:3px;">
                <span style="width:6px;height:6px;border-radius:999px;background:#012d1d;border:1px solid #c89b3c;"></span>
                <span style="width:8px;height:8px;border-radius:999px;background:#c89b3c;border:1.5px solid #012d1d;"></span>
                <span style="width:5px;height:5px;border-radius:999px;background:#012d1d;border:1px solid #c89b3c;"></span>
              </div>
              <div style="background:rgba(255,255,255,0.92);border:1px solid #c89b3c;padding:2px 8px;border-radius:8px;box-shadow:0 2px 6px rgba(1,45,29,0.12);text-align:center;">
                <div style="font-size:10px;font-weight:800;color:#012d1d;line-height:1.2;">🇻🇳 ${labelTitle}</div>
                <div style="font-size:9px;font-weight:600;color:#b45309;line-height:1.15;">${subTitle}</div>
              </div>
            </div>
          `;
          return L.marker(latlng, {
            icon: L.divIcon({
              className: "",
              html,
              iconSize: [130, 44],
              iconAnchor: [20, 22],
            }),
            interactive: false,
          });
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onEachFeature: (feature: any, layer: any) => {
          const { code, name, bbox, isArchipelago } = feature.properties;
          if (isArchipelago) return;

          layer.bindTooltip(name, {
            sticky: true,
            direction: "top",
            className: "ocop-province-tooltip",
          });

          layer.on({
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            mouseover: (e: any) => {
              if (selectedCodeRef.current !== code) {
                e.target.setStyle({
                  weight: 2.2,
                  fillOpacity: 0.65,
                });
              }
            },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            mouseout: (e: any) => {
              if (geojsonLayerRef.current) {
                geojsonLayerRef.current.resetStyle(e.target);
              }
            },
            click: () => {
              selectedCodeRef.current = code;
              setSelectedProvince(feature.properties);
              if (geojsonLayerRef.current) {
                geojsonLayerRef.current.setStyle(getPolygonStyle);
              }
              if (bbox && bbox.length === 4 && mapInstanceRef.current) {
                mapInstanceRef.current.fitBounds(
                  [
                    [bbox[1], bbox[0]],
                    [bbox[3], bbox[2]],
                  ],
                  {
                    padding: [40, 40],
                    maxZoom: 9.5,
                    animate: true,
                    duration: 0.85,
                  },
                );
              }
            },
          });
        },
      }).addTo(mapInstanceRef.current);

      updateMapByZoomLevel();
    }
  }, [leafletReady, geoData, getPolygonStyle, updateMapByZoomLevel]);

  useEffect(() => {
    updateMapByZoomLevel();
  }, [activeLayer, selectedProvince, updateMapByZoomLevel]);

  const flyToPreset = (lat: number, lng: number, zoom: number) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([lat, lng], zoom, {
        duration: 1.0,
        easeLinearity: 0.25,
      });
    }
  };

  const selectedItems = (itemsByProvince[selectedProvince.code] || []).filter(
    (i) => activeLayer === "all" || i.layer === activeLayer,
  );

  const selectedRegionName =
    REGION_COLORS[REGION_BY_PROVINCE[selectedProvince.code] || "bac"].name;

  const selectedAdminUnit = ADMIN_UNIT_INFO[selectedProvince.code];

  return (
    <section className="w-full py-6 bg-surface-container-low/40">
      <style>{`
        .ocop-map-card {
          transition:
            transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: auto;
          cursor: pointer;
          will-change: transform;
        }
        .ocop-map-card:hover {
          transform: translateY(-2px) scale(1.02);
          z-index: 9999 !important;
        }
        .ocop-province-title-label {
          text-shadow: 0 0 4px #ffffff, 0 0 8px #ffffff, 0 1px 2px rgba(0,0,0,0.3);
          pointer-events: none;
        }
        .ocop-province-tooltip {
          background: #012d1d !important;
          color: #ffffff !important;
          border: 1px solid #c89b3c !important;
          border-radius: 6px !important;
          font-weight: 700 !important;
          font-size: 11px !important;
          padding: 3px 8px !important;
        }
      `}</style>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
        {/* THANH ĐIỀU KHIỂN LỚP & 4 MỨC ZOOM */}
        <div className="bg-surface-container-lowest border border-surface-container rounded-2xl p-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="bg-primary text-tertiary-fixed-dim font-bold px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase">
              {tr("BẢN ĐỒ VIỆT NAM", locale)}
            </span>
            <div>
              <h2 className="font-serif font-bold text-primary text-base sm:text-lg leading-tight">
                {tr(
                  "Không gian Đặc sản, Làng nghề & Điểm đến 34 Tỉnh/Thành (6 TP trực thuộc TW • 28 Tỉnh)",
                  locale,
                )}
              </h2>
              <div className="text-xs text-secondary font-semibold mt-0.5">
                {zoomIndicator}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all" as LayerType, label: "🗺️ Tất cả" },
              { id: "products" as LayerType, label: "⭐ Đặc sản OCOP" },
              { id: "villages" as LayerType, label: "🏺 Làng nghề" },
              { id: "destinations" as LayerType, label: "🌿 Điểm đến" },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveLayer(btn.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                  activeLayer === btn.id
                    ? "bg-primary text-white shadow-xs"
                    : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                }`}
              >
                {tr(btn.label, locale)}
              </button>
            ))}

            <div className="w-full sm:w-auto pt-2 sm:pt-0 sm:pl-2 sm:ml-1 border-t sm:border-t-0 sm:border-l border-surface-container flex items-center gap-1 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => flyToPreset(16.0, 107.8, 5.5)}
                className="px-2.5 py-1 bg-surface-container-low hover:bg-surface-container text-primary rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors duration-250 ease-out outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                title={tr("Mức 0: Tổng quan 3 Miền", locale)}
              >
                {tr("Mức 0", locale)}
              </button>
              <button
                type="button"
                onClick={() => flyToPreset(16.0, 107.8, 6.75)}
                className="px-2.5 py-1 bg-surface-container-low hover:bg-surface-container text-primary rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors duration-250 ease-out outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                title={tr("Mức 1.5: Ranh giới & Tên 34 tỉnh", locale)}
              >
                {tr("Mức 1.5", locale)}
              </button>
              <button
                type="button"
                onClick={() =>
                  flyToPreset(
                    selectedProvince.center?.[1] ?? 20.97,
                    selectedProvince.center?.[0] ?? 105.64,
                    8.0,
                  )
                }
                className="px-2.5 py-1 bg-surface-container-low hover:bg-surface-container text-primary rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors duration-250 ease-out outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                title={tr("Mức 2: Mỗi tỉnh 1 đại diện", locale)}
              >
                {tr("Mức 2", locale)}
              </button>
              <button
                type="button"
                onClick={() =>
                  flyToPreset(
                    selectedProvince.center?.[1] ?? 20.97,
                    selectedProvince.center?.[0] ?? 105.64,
                    9.5,
                  )
                }
                className="px-2.5 py-1 bg-surface-container-low hover:bg-surface-container text-primary rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors duration-250 ease-out outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                title={tr("Mức 3: Chi tiết từng khu vực trong tỉnh", locale)}
              >
                {tr("Mức 3", locale)}
              </button>
            </div>
          </div>
        </div>

        {/* KHUNG 2 CỘT CÂN ĐỐI: TRÁI (BẢN ĐỒ VN + 2 QUẦN ĐẢO + 4 MỨC ZOOM) - PHẢI (HỒ SƠ ĐỊA PHƯƠNG) */}
        <div className="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-0 isolate">
          {/* Cột trái (58%): Bản đồ Việt Nam sạch không có nước ngoài + Cuộn chuột 4 cấp Zoom */}
          <div className="lg:col-span-7 relative z-0 isolate overflow-hidden border-b lg:border-b-0 lg:border-r border-surface-container bg-[#eaf2ee]">
            <div
              ref={mapContainerRef}
              className="w-full h-[52vh] min-h-[360px] lg:h-[74vh] lg:min-h-[540px] max-h-[760px]"
              style={{ background: "#eaf2ee" }}
            />

            {/* Chú giải góc trái dưới */}
            <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto bg-white/92 backdrop-blur-xs px-3 py-2 rounded-xl border border-surface-container z-[400] text-[11px] flex flex-wrap items-center gap-2.5 sm:gap-3 shadow-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />{" "}
                {tr("Miền Bắc", locale)}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />{" "}
                {tr("Miền Trung", locale)}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0ea5e9]" />{" "}
                {tr("Miền Nam", locale)}
              </span>
              <span className="text-outline hidden sm:inline">•</span>
              <span className="text-on-surface-variant hidden sm:inline">
                {tr("Cuộn chuột để chuyển Mức 0 → 1.5 → 2 → 3", locale)}
              </span>
            </div>
          </div>

          {/* Cột phải (42%): Danh sách Đặc sản OCOP, Làng nghề & Điểm đến của Tỉnh đang chọn */}
          <aside className="lg:col-span-5 p-4 sm:p-6 flex flex-col justify-between h-auto max-h-[520px] lg:h-[74vh] lg:min-h-[540px] lg:max-h-[760px] bg-surface-container-lowest">
            <div className="overflow-y-auto pr-1">
              <div className="flex items-start justify-between gap-2 border-b border-surface-container pb-3 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] uppercase tracking-wider text-secondary font-bold">
                      {tr(selectedRegionName, locale)}
                    </span>
                    <span className="text-outline">•</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        selectedAdminUnit?.adminType === "city"
                          ? "bg-primary/10 text-primary border border-primary/20"
                          : "bg-secondary/10 text-secondary border border-secondary/20"
                      }`}
                    >
                      {tr(
                        selectedAdminUnit?.adminType === "city"
                          ? "Thành phố trực thuộc TW"
                          : "Tỉnh",
                        locale,
                      )}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-primary mt-1">
                    {selectedAdminUnit?.officialName || selectedProvince.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {selectedAdminUnit?.mergedFrom ? (
                      <>
                        <span className="font-semibold text-primary">
                          {tr("Gộp từ:", locale)}
                        </span>{" "}
                        {selectedAdminUnit.mergedFrom}
                      </>
                    ) : (
                      tr("Giữ nguyên địa giới hành chính", locale)
                    )}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-surface-beige text-primary font-mono text-xs font-bold border border-surface-container shrink-0">
                  {tr(`${selectedItems.length} điểm tiêu biểu`, locale)}
                </span>
              </div>

              <div className="space-y-3">
                {selectedItems.map((item, idx) => {
                  const badge = LAYER_BADGE[item.layer];
                  return (
                    <div
                      key={`${item.code}-${idx}`}
                      onClick={() => flyToPreset(item.lat, item.lng, 10.0)}
                      className="flex gap-3 p-3 rounded-xl border border-surface-container bg-surface-container-low/40 hover:border-primary hover:bg-surface-light-green/40 cursor-pointer transition"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-14 h-14 rounded-lg object-cover shrink-0 border border-surface-container"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            style={{ backgroundColor: badge.bgHex }}
                            className="text-[10px] text-white font-semibold px-2 py-0.5 rounded-full"
                          >
                            {tr(badge.label, locale)}
                          </span>
                          <span className="text-xs text-on-surface-variant font-medium truncate">
                            {item.area}
                          </span>
                        </div>
                        <h4 className="font-bold text-primary text-sm mt-1 truncate">
                          {item.title}
                        </h4>
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-xs text-accent font-semibold">
                            {"★".repeat(item.stars)} (
                            {tr(`${item.stars} sao OCOP`, locale)})
                          </span>
                          {item.detailHref && (
                            <Link
                              href={localizeHref(item.detailHref, locale)}
                              onClick={(e) => e.stopPropagation()}
                              className="text-[11px] font-bold text-secondary hover:underline"
                            >
                              {tr("Chi tiết →", locale)}
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-surface-container flex items-center gap-2.5 shrink-0">
              <Link
                href={localizeHref(
                  `/vi/san-pham-ocop?province=${selectedProvince.code}`,
                  locale,
                )}
                className="flex-1 text-center py-2.5 px-3 bg-primary text-white text-xs font-semibold rounded-xl hover:bg-primary-action transition-colors"
              >
                {tr(
                  `Sản phẩm tại ${selectedProvince.name.replace("TP. ", "")}`,
                  locale,
                )}
              </Link>
              <Link
                href={localizeHref(
                  `/vi/diem-den-du-lich?province=${selectedProvince.code}`,
                  locale,
                )}
                className="flex-1 text-center py-2.5 px-3 bg-surface-container-low border border-surface-container text-primary text-xs font-semibold rounded-xl hover:bg-surface-container transition-colors"
              >
                {tr("Điểm đến du lịch", locale)}
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default InteractiveGisWorkspace;
