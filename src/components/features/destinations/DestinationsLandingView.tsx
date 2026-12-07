import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { DestinationSubnav } from "./DestinationSubnav";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { PageHero } from "@/components/ui/PageHero";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { UrlFilterBarClient, type FilterField } from "@/components/ui/UrlFilterBarClient";
import { getPaginationInfo } from "@/lib/pagination";
import type { LandingPage, Province } from "@/payload-types";
import type { PaginatedDestinationsResult } from "@/lib/data/destinations";

export interface DestinationsLandingViewProps {
  landing: LandingPage | null;
  result: PaginatedDestinationsResult;
  provinces: Province[];
  selectedProvince?: string;
  baseUrl: string;
}

export function DestinationsLandingView({
  landing,
  result,
  provinces,
  selectedProvince,
  baseUrl,
}: DestinationsLandingViewProps) {
  const heading =
    landing?.heading || "Điểm Đến & Du Lịch Văn Hóa Nông Thôn OCOP";
  const intro =
    landing?.intro ||
    "Khám phá không gian văn hóa bản địa, vùng trồng trọt di sản và mạng lưới làng nghề truyền thống gắn liền với hệ sinh thái sản phẩm OCOP đạt chuẩn quốc gia.";

  const filterFields: FilterField[] = [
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
      <DestinationSubnav activeTab="all" />

      <PageHero
        eyebrow="DU LỊCH NÔNG THÔN & DI SẢN BẢN ĐỊA"
        title={heading}
        description={intro}
        breadcrumbs={[{ label: "Điểm đến du lịch" }]}
      >
        {/* 2 Feature Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-white/15">
          <LocaleLink
            href="/vi/diem-den-du-lich/du-lich-sinh-thai-trai-nghiem-ocop"
            className="group p-5 sm:p-6 rounded-2xl bg-white/95 hover:bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border border-white/20 hover:border-accent shadow-sm flex items-start gap-4 outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <span className="material-symbols-outlined text-[28px]">
                eco
              </span>
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] mb-1">
                <Tr text="Du lịch sinh thái & Trải nghiệm OCOP" />
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-2">
                <Tr text="Trekking vùng nguyên liệu hữu cơ, miệt vườn trái cây và du lịch cộng đồng nông thôn." />
              </p>
            </div>
          </LocaleLink>

          <LocaleLink
            href="/vi/diem-den-du-lich/lang-nghe-truyen-thong"
            className="group p-5 sm:p-6 rounded-2xl bg-white/95 hover:bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border border-white/20 hover:border-accent shadow-sm flex items-start gap-4 outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <span className="material-symbols-outlined text-[28px]">
                palette
              </span>
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] mb-1">
                <Tr text="Làng nghề truyền thống Việt Nam" />
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-2">
                <Tr text="Gốm sứ, dệt lụa, mây tre đan, điêu khắc đá — nơi bảo tồn hồn cốt văn hóa nghìn năm." />
              </p>
            </div>
          </LocaleLink>
        </div>
      </PageHero>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">

        {/* Filter Bar */}
        <section className="mb-8">
          <UrlFilterBarClient fields={filterFields} />
        </section>

        {/* Results Grid */}
        {result.docs.length === 0 ? (
          <EmptyState
            title="Chưa tìm thấy điểm đến phù hợp"
            description="Hiện chưa có điểm đến du lịch hoặc làng nghề nào theo tiêu chí bạn vừa chọn. Hãy thử xóa bớt bộ lọc."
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
          searchParams={{ province: selectedProvince }}
        />
      </div>
    </div>
  );
}

export default DestinationsLandingView;
