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

const ECOSYSTEM_OPTIONS = [
  { value: "", label: "Tất cả hệ sinh thái" },
  { value: "HIGHLAND_TEA_COFFEE", label: "Cao nguyên Chè & Cà phê" },
  { value: "RIVER_GARDEN_DELTA", label: "Sông nước Miệt vườn" },
  { value: "MEDICINAL_FOREST", label: "Rừng Dược liệu Bản địa" },
  { value: "COASTAL_ISLAND", label: "Duyên hải & Đảo ngọc" },
];

export interface EcoTourismViewProps {
  landing: LandingPage | null;
  result: PaginatedDestinationsResult;
  provinces: Province[];
  selectedEcosystem?: string;
  selectedProvince?: string;
  baseUrl: string;
}

export function EcoTourismView({
  landing,
  result,
  provinces,
  selectedEcosystem,
  selectedProvince,
  baseUrl,
}: EcoTourismViewProps) {
  const heading =
    landing?.heading || "Du Lịch Sinh Thái & Trải Nghiệm OCOP";
  const intro =
    landing?.intro ||
    "Khám phá các tuyến du lịch nông thôn gắn liền với vùng nguyên liệu OCOP sạch, mô hình nông nghiệp tuần hoàn và văn hóa cộng đồng bản địa.";

  const filterFields: FilterField[] = [
    {
      name: "ecosystem",
      label: "Hệ sinh thái",
      options: ECOSYSTEM_OPTIONS,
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
      <DestinationSubnav activeTab="eco" />

      <PageHero
        eyebrow="HÀNH TRÌNH NÔNG THÔN MỞ CỬA"
        title={heading}
        description={intro}
        breadcrumbs={[
          { label: "Điểm đến du lịch", href: "/vi/diem-den-du-lich" },
          { label: "Du lịch sinh thái" },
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
            title="Chưa tìm thấy tuyến du lịch sinh thái phù hợp"
            description="Hãy thử chọn hệ sinh thái khác hoặc đặt lại bộ lọc để xem các tuyến điểm đến hấp dẫn."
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
            ecosystem: selectedEcosystem,
            province: selectedProvince,
          }}
        />
      </div>
    </div>
  );
}

export default EcoTourismView;
