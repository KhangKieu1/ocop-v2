import React from "react";
import { DestinationSubnav } from "./DestinationSubnav";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { PageHero } from "@/components/ui/PageHero";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { UrlFilterBarClient, type FilterField } from "@/components/ui/UrlFilterBarClient";
import { getPaginationInfo } from "@/lib/pagination";
import type { LandingPage, Province } from "@/payload-types";
import type { PaginatedDestinationsResult } from "@/lib/data/destinations";

const CRAFT_OPTIONS = [
  { value: "", label: "Tất cả nhóm nghề" },
  { value: "GOM_SU", label: "Gốm sứ truyền thống" },
  { value: "DET_MAY", label: "Dệt the & Thổ cẩm" },
  { value: "MAY_TRE_DAN", label: "Mây tre đan" },
  { value: "DIEU_KHAC", label: "Điêu khắc mỹ nghệ" },
  { value: "KIM_HOAN", label: "Kim hoàn & Đậu bạc" },
  { value: "KHAC", label: "Nghề thủ công khác" },
];

export interface CraftVillagesViewProps {
  landing: LandingPage | null;
  result: PaginatedDestinationsResult;
  provinces: Province[];
  selectedCraft?: string;
  selectedProvince?: string;
  searchQuery?: string;
  baseUrl: string;
}

export function CraftVillagesView({
  landing,
  result,
  provinces,
  selectedCraft,
  selectedProvince,
  searchQuery,
  baseUrl,
}: CraftVillagesViewProps) {
  const heading =
    landing?.heading || "Hồn Cốt Làng Nghề Truyền Thống Việt Nam";
  const intro =
    landing?.intro ||
    "Tôn vinh hàng nghìn làng nghề truyền thống trên dải đất hình chữ S, nơi lưu giữ tinh hoa tổ nghề, trầm tích văn hóa và khát vọng vươn tầm thế giới qua từng chứng chỉ OCOP Quốc gia.";

  const filterFields: FilterField[] = [
    {
      name: "craft",
      label: "Nhóm nghề thủ công",
      options: CRAFT_OPTIONS,
    },
    {
      name: "province",
      label: "Tỉnh / Thành phố",
      options: [
        { value: "", label: "Tất cả địa phương" },
        ...provinces.map((p) => ({ value: p.slug, label: p.name })),
      ],
    },
  ];

  const pagination = getPaginationInfo(
    result.totalDocs,
    result.page,
    result.limit,
  );

  return (
    <div className="w-full bg-surface min-h-screen pb-16">
      <DestinationSubnav activeTab="craft" />

      <PageHero
        eyebrow="DI SẢN TRĂM NĂM — TINH HOA TỔ NGHỀ"
        title={heading}
        description={intro}
        breadcrumbs={[
          { label: "Điểm đến du lịch", href: "/vi/diem-den-du-lich" },
          { label: "Làng nghề truyền thống" },
        ]}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">

        {/* Filter Bar */}
        <section className="mb-8">
          <UrlFilterBarClient fields={filterFields} />
        </section>

        {/* Results Grid */}
        {result.docs.length === 0 ? (
          <EmptyState
            title="Chưa tìm thấy làng nghề phù hợp"
            description="Hãy thử chọn nhóm nghề khác hoặc từ khóa tìm kiếm tổng quát hơn."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {result.docs.map((dest, idx) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                priority={idx < 3}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          pagination={pagination}
          baseUrl={baseUrl}
          searchParams={{
            craft: selectedCraft,
            province: selectedProvince,
            q: searchQuery,
          }}
        />
      </div>
    </div>
  );
}

export default CraftVillagesView;
