"use client";

import React from "react";
import { SectionSubNav, type SubNavTab } from "@/components/ui/SectionSubNav";

const TABS: SubNavTab[] = [
  { href: "/vi/cau-chuyen-ocop", label: "Tất cả câu chuyện", exact: true },
  {
    href: "/vi/cau-chuyen-ocop/van-hoa-tinh-hoa-ban-dia",
    label: "Văn hóa & Tinh hoa bản địa",
  },
  {
    href: "/vi/cau-chuyen-ocop/phong-su-da-phuong-tien",
    label: "Phóng sự đa phương tiện",
  },
  {
    href: "/vi/cau-chuyen-ocop/hanh-trinh-chu-the-ocop",
    label: "Hành trình chủ thể",
  },
];

export function StoriesSubNav() {
  return <SectionSubNav tabs={TABS} ariaLabel="Chuyên mục Câu chuyện OCOP" />;
}
