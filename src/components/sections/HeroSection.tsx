import React from "react";
import Link from "next/link";
import { MediaImage } from "@/components/ui/MediaImage";
import type { HeroBlock } from "@/payload-types";
import { type AppLocale, localizeHref, tr } from "@/lib/i18n";

export interface HeroSectionProps {
  block: HeroBlock;
  locale?: AppLocale;
}

export function HeroSection({ block, locale = "vi" }: HeroSectionProps) {
  const { eyebrow, heading, subheading, image, primaryCta, secondaryCta } =
    block;

  return (
    <section className="relative w-full overflow-hidden bg-primary text-on-primary">
      {/* Background Image with Fallback */}
      <div className="absolute inset-0">
        <MediaImage
          media={image}
          src="/anh_phong_canh.webp"
          alt="Phong cảnh OCOP Việt Nam"
          fill
          priority
          className="w-full h-full"
          imageClassName="object-cover"
        />
        {/* Dark Emerald Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#012d1d]/95 via-[#012d1d]/85 to-black/75" />
      </div>

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 flex flex-col justify-center min-h-[36vh] sm:min-h-[42vh] lg:min-h-[46vh]">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 max-w-full mb-2.5">
            <span className="text-tertiary-fixed-dim font-label-md text-[11px] sm:text-label-md uppercase tracking-[0.12em] sm:tracking-[0.2em] font-bold">
              {tr(eyebrow, locale)}
            </span>
            <span className="hidden sm:inline-block w-8 h-[1px] bg-tertiary-fixed-dim/60 shrink-0" />
          </div>
        )}

        <h1 className="font-serif text-[28px] sm:text-4xl md:text-5xl font-bold text-white max-w-3xl leading-[1.18] tracking-tight">
          {tr(heading, locale)}
        </h1>

        {subheading && (
          <p className="font-body-lg text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mt-3.5 sm:mt-4 leading-relaxed font-light">
            {tr(subheading, locale)}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-6">
          {primaryCta && (
            <Link
              href={localizeHref(primaryCta.href, locale)}
              className="group/cta px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover text-primary font-semibold text-sm tracking-wide transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-md flex items-center justify-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span>{tr(primaryCta.label, locale)}</span>
              <span className="material-symbols-outlined text-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0.5">
                arrow_forward
              </span>
            </Link>
          )}

          {secondaryCta && (
            <Link
              href={localizeHref(secondaryCta.href, locale)}
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 font-medium text-sm text-center tracking-wide transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {tr(secondaryCta.label, locale)}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
