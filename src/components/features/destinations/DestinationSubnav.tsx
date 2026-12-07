"use client";

import React from "react";
import { SectionSubNav, type SubNavTab } from "@/components/ui/SectionSubNav";

export interface DestinationSubnavProps {
  activeTab?: "all" | "eco" | "craft" | "map";
  locale?: string;
}

export function DestinationSubnav({
  activeTab = "all",
  locale = "vi",
}: DestinationSubnavProps) {
  const tabs: SubNavTab[] = [
    {
      label: "Tất cả điểm đến",
      href: `/${locale}/diem-den-du-lich`,
      active: activeTab === "all",
    },
    {
      label: "Du lịch sinh thái & Trải nghiệm",
      href: `/${locale}/diem-den-du-lich/du-lich-sinh-thai-trai-nghiem-ocop`,
      active: activeTab === "eco",
    },
    {
      label: "Làng nghề truyền thống",
      href: `/${locale}/diem-den-du-lich/lang-nghe-truyen-thong`,
      active: activeTab === "craft",
    },
    {
      label: "Bản đồ GIS OCOP",
      href: `/${locale}/diem-den-du-lich/ban-do-ocop-viet-nam`,
      active: activeTab === "map",
    },
  ];

  return (
    <SectionSubNav tabs={tabs} ariaLabel="Phân mục Điểm đến du lịch OCOP" />
  );
}

export default DestinationSubnav;
