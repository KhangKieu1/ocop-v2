"use client";

import React from "react";
import { SectionSubNav, type SubNavTab } from "@/components/ui/SectionSubNav";

const TABS: SubNavTab[] = [
  { href: "/vi/ocop-hoi-nhap", label: "Tổng quan & Trụ cột", exact: true },
  {
    href: "/vi/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te",
    label: "Xuất khẩu & Thị trường",
  },
  {
    href: "/vi/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te",
    label: "Tiêu chuẩn & Chứng nhận",
  },
  { href: "/vi/ocop-hoi-nhap/chuyen-doi-so-ocop", label: "Chuyển đổi số OCOP" },
];

export function IntegrationSubNav() {
  return <SectionSubNav tabs={TABS} ariaLabel="Chuyên mục OCOP Hội nhập" />;
}
