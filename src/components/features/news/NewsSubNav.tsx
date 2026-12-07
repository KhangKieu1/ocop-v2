"use client";

import React from "react";
import { SectionSubNav, type SubNavTab } from "@/components/ui/SectionSubNav";

const NAV_TABS: SubNavTab[] = [
  { label: "Tất cả tin & Sự kiện", href: "/vi/tin-tuc-su-kien", exact: true },
  {
    label: "Chính sách & Cơ chế",
    href: "/vi/tin-tuc-su-kien/chinh-sach-va-co-che",
  },
  {
    label: "Xúc tiến thương mại",
    href: "/vi/tin-tuc-su-kien/xuc-tien-thuong-mai",
  },
  { label: "OCOP địa phương", href: "/vi/tin-tuc-su-kien/ocop-dia-phuong" },
];

export function NewsSubNav() {
  return (
    <SectionSubNav tabs={NAV_TABS} ariaLabel="Phân mục Tin tức & Sự kiện" />
  );
}

export default NewsSubNav;
