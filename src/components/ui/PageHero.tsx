import React from "react";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";
import { Tr } from "@/components/providers/LocaleProvider";

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
  className?: string;
}

/**
 * Editorial Masthead dùng chung mang bảng màu xanh lục bảo đậm + vàng đồng
 * đồng bộ với Trang chủ (/vi) và tạo chiều sâu tạp chí cho mọi chuyên mục.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  className = "",
}: PageHeroProps) {
  return (
    <section
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#012d1d] via-[#133828] to-[#1b4332] text-white border-b-2 border-accent/35 ${className}`}
    >
      {/* Subtle decorative glow & editorial dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #e9c176 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-primary-fixed/10 blur-3xl" />

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 sm:pb-8">
        {/* Top Masthead Strip: Breadcrumb + Editorial Issue Stamp */}
        <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-white/12">
          <div className="inline-flex max-w-full items-center px-3 py-1 rounded-full bg-black/25 border border-white/10 backdrop-blur-xs">
            <Breadcrumb items={breadcrumbs} variant="dark" />
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-tertiary-fixed-dim/85 shrink-0">
            <span className="material-symbols-outlined text-[15px] text-accent">
              auto_stories
            </span>
            <span><Tr text="Ấn phẩm điện tử OCOP Việt Nam" /></span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          <div className="lg:col-span-9 max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-label-md text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-tertiary-fixed-dim">
                <Tr text={eyebrow} />
              </span>
              <span className="w-10 h-[1px] bg-accent/70" />
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl md:text-[2.25rem] font-bold text-white tracking-tight leading-[1.16]">
              <Tr text={title} />
            </h1>

            {description && (
              <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed font-light max-w-2xl">
                <Tr text={description} />
              </p>
            )}
          </div>

          {/* Right Editorial Seal on Desktop */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-end justify-end text-right">
            <div className="px-4 py-2.5 rounded-2xl bg-white/[0.06] border border-white/12 backdrop-blur-xs">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-tertiary-fixed-dim font-semibold">
                <Tr text="CHUYÊN MỤC CHÍNH THỨC" />
              </span>
              <span className="block font-serif text-sm font-semibold text-white mt-0.5">
                <Tr text="Di sản & Giá trị Nông sản Việt" />
              </span>
            </div>
          </div>
        </div>

        {/* Double Editorial Rule */}
        <div className="mt-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-accent/60 via-white/20 to-transparent" />
          <div className="h-[1px] w-2/3 bg-gradient-to-r from-accent/30 to-transparent mt-1" />
        </div>

        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}

export default PageHero;
