import React from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { AdBannerSlot, Media } from "@/payload-types";

function hasValidMedia(image?: Media | string | null): boolean {
  if (!image) return false;
  if (typeof image === "string") return image.trim().length > 0;
  return Boolean(image.url || image.filename);
}

export interface HorizontalAdBannerProps {
  position: "top" | "bottom";
  slot?: AdBannerSlot | null;
  enabled?: boolean | null;
}

/**
 * Banner ngang phía trên / phía dưới (chỉ hiển thị ảnh thuần, không gắn link).
 * - Desktop: khung Leaderboard rộng (1280x100px) căn theo khung nội dung chính.
 * - Mobile: khung nhỏ gọn tỉ lệ Mobile Banner (360x72px), hỗ trợ ảnh riêng mobileImage từ CMS.
 */
export function HorizontalAdBanner({
  position,
  slot,
  enabled = true,
}: HorizontalAdBannerProps) {
  if (enabled === false) return null;

  const isTop = position === "top";
  const hasDesktopImage = hasValidMedia(slot?.image);
  const hasMobileImage = hasValidMedia(slot?.mobileImage);
  const altText =
    slot?.title ||
    (isTop ? "Banner quảng cáo phía trên" : "Banner quảng cáo phía dưới");

  return (
    <div
      aria-label={altText}
      className={`w-full bg-surface-container-low/70 ${
        isTop
          ? "border-b border-surface-container/70 py-2 sm:py-2.5"
          : "border-t border-surface-container/70 py-2.5 sm:py-3"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* PHIÊN BẢN MOBILE (< 640px) — Thiết kế gọn nhẹ đúng chuẩn Mobile Banner */}
        <div className="sm:hidden">
          {hasMobileImage || hasDesktopImage ? (
            <div className="relative w-full h-[68px] rounded-xl overflow-hidden border border-surface-container bg-surface-container-lowest shadow-2xs">
              <MediaImage
                media={hasMobileImage ? slot?.mobileImage : slot?.image}
                alt={altText}
                fill
                sizes="100vw"
                className="w-full h-full"
                imageClassName="object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-[64px] rounded-xl border border-dashed border-primary/25 bg-[#012d1d]/[0.06] flex flex-col items-center justify-center text-center px-3 select-none">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary/80">
                {isTop ? "Vị trí Banner Mobile — Đầu trang" : "Vị trí Banner Mobile — Cuối trang"}
              </span>
              <span className="text-[10px] text-on-surface-variant mt-0.5">
                Ảnh quảng cáo 360 × 80px (Thay ảnh trong CMS)
              </span>
            </div>
          )}
        </div>

        {/* PHIÊN BẢN DESKTOP / TABLET (>= 640px) */}
        <div className="hidden sm:block">
          {hasDesktopImage ? (
            <div className="relative w-full h-[88px] lg:h-[100px] rounded-xl overflow-hidden border border-surface-container bg-surface-container-lowest shadow-2xs">
              <MediaImage
                media={slot?.image}
                alt={altText}
                fill
                sizes="(max-width: 1440px) 100vw, 1360px"
                className="w-full h-full"
                imageClassName="object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-[84px] lg:h-[96px] rounded-xl border border-dashed border-primary/30 bg-[#012d1d]/[0.05] flex flex-col items-center justify-center text-center px-6 select-none">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                {isTop
                  ? "Vị trí đặt Banner Quảng cáo Phía Trên"
                  : "Vị trí đặt Banner Quảng cáo Phía Dưới"}
              </span>
              <span className="text-[11.5px] text-on-surface-variant mt-1">
                Kích thước chuẩn: 1280 × 100px • Quản lý &amp; thay ảnh trực tiếp trong CMS
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export interface SideRailBannerProps {
  side: "left" | "right";
  slot?: AdBannerSlot | null;
  enabled?: boolean | null;
}

/**
 * Banner dọc 2 bên bám sát mép trái/phải màn hình giống bố cục báo điện tử (Sticky Skyscraper).
 * Chỉ hiển thị ảnh thuần, không gắn link; tự ẩn trên màn hình nhỏ (< 1280px).
 */
export function SideRailBanner({
  side,
  slot,
  enabled = true,
}: SideRailBannerProps) {
  if (enabled === false) return null;

  const isLeft = side === "left";
  const hasCustomImage = hasValidMedia(slot?.image);
  const altText =
    slot?.title ||
    (isLeft ? "Banner quảng cáo bên trái" : "Banner quảng cáo bên phải");

  return (
    <aside
      aria-label={altText}
      className="hidden xl:block w-[150px] 2xl:w-[180px] shrink-0 select-none"
    >
      <div className="sticky top-[62px] py-3">
        {hasCustomImage ? (
          <div className="relative w-full h-[540px] 2xl:h-[600px] rounded-xl overflow-hidden border border-surface-container bg-surface-container-lowest shadow-xs">
            <MediaImage
              media={slot?.image}
              alt={altText}
              fill
              sizes="180px"
              className="w-full h-full"
              imageClassName="object-cover"
            />
          </div>
        ) : (
          <div className="w-full h-[540px] 2xl:h-[600px] rounded-xl border border-dashed border-primary/30 bg-[#012d1d]/[0.06] flex flex-col items-center justify-center text-center px-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
              {isLeft ? "Banner Trái" : "Banner Phải"}
            </span>
            <span className="mt-2 text-xs font-semibold text-primary/80">
              180 × 600px
            </span>
            <span className="mt-2 text-[10.5px] leading-relaxed text-on-surface-variant">
              Vị trí cho thuê quảng cáo
              <br />
              (Thay ảnh trong CMS)
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
