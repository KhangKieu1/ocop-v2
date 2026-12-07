import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { MediaImage } from "./MediaImage";
import { Badge } from "./Badge";
import { ActionArrowLink } from "./ActionArrowLink";
import { getDocPath } from "@/lib/paths";
import { formatProvinceShortName } from "@/lib/province-utils";
import type { Product, Province, Producer } from "@/payload-types";

export interface ProductCardProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

const categoryLabels: Record<string, string> = {
  NONG_SAN_THUC_PHAM: "Nông sản & Thực phẩm",
  DUOC_LIEU_SUC_KHOE: "Dược liệu & Sức khỏe",
  THU_CONG_MY_NGHE: "Thủ công mỹ nghệ",
  DICH_VU_DU_LICH: "Du lịch nông thôn",
  DO_UONG: "Đồ uống",
  SINH_VAT_CANH: "Sinh vật cảnh",
};

const shortCategoryLabels: Record<string, string> = {
  NONG_SAN_THUC_PHAM: "Nông sản",
  DUOC_LIEU_SUC_KHOE: "Dược liệu",
  THU_CONG_MY_NGHE: "Thủ công mỹ nghệ",
  DICH_VU_DU_LICH: "Du lịch",
  DO_UONG: "Đồ uống",
  SINH_VAT_CANH: "Sinh vật cảnh",
};

export function ProductCard({
  product,
  className = "",
  priority = false,
}: ProductCardProps) {
  const href = getDocPath("products", product);
  const provinceName =
    typeof product.province === "object" && product.province !== null
      ? formatProvinceShortName((product.province as Province).name)
      : undefined;

  const producerObj =
    typeof product.producer === "object" && product.producer !== null
      ? (product.producer as Producer)
      : null;
  const producerName = producerObj?.title || producerObj?.name || undefined;
  const coverMedia =
    product.coverImage || product.images?.[0]?.media || undefined;

  const categoryLabel = product.category
    ? shortCategoryLabels[product.category] ||
      categoryLabels[product.category] ||
      product.category
    : null;

  return (
    <article
      className={`bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col group border border-surface-container/60 ${className}`}
    >
      <div className="relative w-full aspect-4/3 overflow-hidden bg-surface-container">
        <MediaImage
          media={coverMedia}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="stars" stars={product.stars}>
            <Tr text={`${product.stars} Sao`} />
          </Badge>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11.5px] text-on-surface-variant mb-1.5 font-body-sm">
            <span className="font-bold text-secondary uppercase tracking-wide shrink-0">
              {provinceName ? provinceName : <Tr text="Việt Nam" />}
            </span>
            {categoryLabel && (
              <span className="text-on-surface-variant/85 truncate text-right">
                <Tr text={categoryLabel} />
              </span>
            )}
          </div>

          <div className="min-h-[3.1rem]">
            <h3 className="font-serif text-base font-bold text-primary group-hover:text-secondary transition-colors line-clamp-2 leading-[1.42] py-[1px]">
              <LocaleLink href={href}>{product.title}</LocaleLink>
            </h3>
          </div>

          <p className="font-body-sm text-xs text-on-surface-variant/90 mt-1.5 h-5 flex items-center gap-1.5 truncate">
            <span className="material-symbols-outlined text-[14px] text-accent shrink-0">
              storefront
            </span>
            <span className="truncate">
              {producerName ? producerName : <Tr text="Chủ thể OCOP tiêu biểu" />}
            </span>
          </p>

          <div className="mt-2 min-h-[2.6rem]">
            <p className="font-body-sm text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
              {product.excerpt || (
                <Tr text="Sản phẩm đạt chứng nhận OCOP được tuyển chọn từ nguồn nguyên liệu bản địa đặc trưng." />
              )}
            </p>
          </div>
        </div>

        <div className="pt-3.5 mt-3.5 border-t border-surface-container/60 flex items-center justify-between gap-2">
          <ActionArrowLink
            href={href}
            label="Xem chi tiết"
            icon="chevron_right"
            size="sm"
          />
          <span className="text-[11.5px] font-medium text-on-surface-variant/80 flex items-center gap-1 shrink-0 whitespace-nowrap">
            <span className="material-symbols-outlined text-[15px] text-accent">
              verified
            </span>
            <span>OCOP</span>
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
