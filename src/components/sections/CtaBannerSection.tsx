import React from "react";
import Link from "next/link";
import type { CtaBannerBlock } from "@/payload-types";
import { type AppLocale, localizeHref, tr } from "@/lib/i18n";

export interface CtaBannerSectionProps {
  block: CtaBannerBlock;
  locale?: AppLocale;
}

export function CtaBannerSection({
  block,
  locale = "vi",
}: CtaBannerSectionProps) {
  const { heading, text, cta } = block;

  const defaultCta = {
    label: "Gửi bài & Hồ sơ OCOP",
    href: "/vi/gui-bai-ho-so-ocop",
  };

  const finalCta = cta || defaultCta;

  return (
    <section className="w-full bg-primary py-12 sm:py-16 lg:py-20 text-on-primary relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-accent/10 pointer-events-none blur-3xl" />
      <div className="absolute -left-20 -top-20 w-96 h-96 rounded-full bg-primary-fixed/10 pointer-events-none blur-3xl" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative text-center flex flex-col items-center">
        <span className="font-label-md text-[11px] sm:text-sm uppercase tracking-widest text-accent font-bold mb-2.5 sm:mb-3">
          {tr("LAN TỎA GIÁ TRỊ OCOP QUỐC GIA", locale)}
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
          {tr(heading, locale)}
        </h2>
        {text && (
          <p className="font-body-lg text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mt-3.5 sm:mt-4 leading-relaxed font-light">
            {tr(text, locale)}
          </p>
        )}
        <div className="mt-7 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <Link
            href={localizeHref(finalCta.href, locale)}
            className="px-6 sm:px-8 py-3.5 rounded-lg bg-accent hover:bg-accent-hover text-primary font-bold text-sm tracking-wide transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-md inline-flex items-center justify-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span>{tr(finalCta.label, locale)}</span>
            <span className="material-symbols-outlined text-[18px]">
              post_add
            </span>
          </Link>
          <Link
            href={localizeHref("/vi/san-pham-ocop", locale)}
            className="px-6 sm:px-8 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm text-center tracking-wide transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {tr("Khám phá sản phẩm OCOP", locale)}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CtaBannerSection;
