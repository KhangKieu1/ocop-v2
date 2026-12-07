"use client";

import React from "react";
import { SectionSubNav, type SubNavTab } from "@/components/ui/SectionSubNav";

const NAV_TABS: SubNavTab[] = [
  { label: "Tất cả sản phẩm", href: "/vi/san-pham-ocop", exact: true },
  {
    label: "Nông sản & Thực phẩm",
    href: "/vi/san-pham-ocop/nong-san-va-thuc-pham",
  },
  {
    label: "Dược liệu & Sức khỏe",
    href: "/vi/san-pham-ocop/duoc-lieu-va-san-pham-suc-khoe",
  },
  { label: "Thủ công mỹ nghệ", href: "/vi/san-pham-ocop/thu-cong-my-nghe" },
  { label: "Sản phẩm theo sao", href: "/vi/san-pham-ocop/san-pham-theo-sao" },
];

export function ProductsSubNav() {
  return <SectionSubNav tabs={NAV_TABS} ariaLabel="Phân loại Sản phẩm OCOP" />;
}

export default ProductsSubNav;
