import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/ui/ProductCard";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { UrlFilterBarClient } from "@/components/ui/UrlFilterBarClient";
import { ProductsSubNav } from "./ProductsSubNav";
import { getPaginationInfo } from "@/lib/pagination";
import { formatProvinceShortName } from "@/lib/province-utils";
import type { LandingPage, Province } from "@/payload-types";
import type { PaginatedProductsResult } from "@/lib/data/products";

export interface ProductsListViewProps {
  landing?: LandingPage | null;
  result: PaginatedProductsResult;
  provinces: Province[];
  baseUrl: string;
  pageTitle: string;
  pageDescription: string;
  selectedStars?: number;
  selectedCategory?: string;
  selectedProvince?: string;
  searchQuery?: string;
  categoryFixed?: boolean;
  breadcrumbItems?: Array<{ label: string; href?: string }>;
}

const CATEGORY_OPTIONS = [
  { value: "NONG_SAN_THUC_PHAM", label: "Nông sản & Thực phẩm" },
  { value: "DUOC_LIEU_SUC_KHOE", label: "Dược liệu & Sức khỏe" },
  { value: "THU_CONG_MY_NGHE", label: "Thủ công mỹ nghệ" },
  { value: "KHAC", label: "Ngành hàng khác" },
];

const STAR_OPTIONS = [
  { value: "5", label: "5 Sao (Cấp Quốc gia)" },
  { value: "4", label: "4 Sao (Cấp Tỉnh)" },
  { value: "3", label: "3 Sao (Cấp Tỉnh)" },
];

export function ProductsListView({
  landing,
  result,
  provinces,
  baseUrl,
  pageTitle,
  pageDescription,
  selectedStars,
  selectedCategory,
  selectedProvince,
  searchQuery,
  categoryFixed = false,
  breadcrumbItems,
}: ProductsListViewProps) {
  const {
    docs: products,
    totalDocs,
    page: currentPage,
    limit: pageSize,
  } = result;
  const pagination = getPaginationInfo(totalDocs, currentPage, pageSize);

  const title = landing?.heading || pageTitle;
  const description = landing?.intro || pageDescription;

  const provinceOptions = provinces.map((p) => ({
    value: p.slug,
    label: formatProvinceShortName(p.name),
  }));

  const filterFields = [
    {
      name: "stars",
      label: "Hạng sao",
      options: STAR_OPTIONS,
    },
    ...(!categoryFixed
      ? [
          {
            name: "category",
            label: "Ngành hàng",
            options: CATEGORY_OPTIONS,
          },
        ]
      : []),
    {
      name: "province",
      label: "Tỉnh / Thành phố",
      options: provinceOptions,
    },
  ];

  const defaultBreadcrumbs = [
    {
      label: "Sản phẩm OCOP",
      href: baseUrl.endsWith("/san-pham-ocop") ? undefined : "/vi/san-pham-ocop",
    },
    ...(!baseUrl.endsWith("/san-pham-ocop") ? [{ label: pageTitle }] : []),
  ];

  return (
    <div className="w-full bg-surface pb-16">
      <ProductsSubNav />

      <PageHero
        eyebrow="HỆ SINH THÁI SẢN PHẨM OCOP VIỆT NAM"
        title={title}
        description={description}
        breadcrumbs={breadcrumbItems || defaultBreadcrumbs}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Filter Bar */}
        <div className="mb-8">
          <UrlFilterBarClient fields={filterFields} />
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <EmptyState
            title="Không tìm thấy sản phẩm phù hợp"
            description="Vui lòng thử thay đổi hạng sao, ngành hàng hoặc chọn tỉnh thành khác."
            actionHref={baseUrl}
            actionLabel="Xóa bộ lọc"
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <ProductCard
                key={product.id || product.slug}
                product={product}
                priority={idx < 4}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          pagination={pagination}
          baseUrl={baseUrl}
          searchParams={{
            stars: selectedStars,
            category: !categoryFixed ? selectedCategory : undefined,
            province: selectedProvince,
            q: searchQuery,
          }}
        />
      </div>
    </div>
  );
}

export default ProductsListView;
