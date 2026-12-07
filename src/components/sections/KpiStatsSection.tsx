import React from "react";
import type { KpiStatsBlock } from "@/payload-types";
import { type AppLocale, tr } from "@/lib/i18n";

export interface KpiStatsSectionProps {
  block: KpiStatsBlock;
  locale?: AppLocale;
}

export function KpiStatsSection({
  block,
  locale = "vi",
}: KpiStatsSectionProps) {
  const items = block.items || [];

  if (items.length === 0) return null;

  return (
    <section className="w-full bg-primary-container text-on-primary-fixed py-8 sm:py-12">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 md:gap-0 md:divide-x divide-on-primary-container/20">
          {items.map((stat, idx) => (
            <div
              key={stat.id || idx}
              className="flex flex-col items-center justify-center text-center rounded-xl md:rounded-none bg-white/[0.05] md:bg-transparent border border-white/10 md:border-0 p-4 md:py-0 md:px-4"
            >
              <span className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-accent mb-1.5 sm:mb-2 tracking-tight">
                {stat.value}
              </span>
              <span className="font-body-md text-xs sm:text-sm md:text-base font-semibold text-on-primary leading-snug">
                {tr(stat.label, locale)}
              </span>
              {stat.note && (
                <span className="font-body-sm text-[11px] sm:text-xs text-on-primary-container/80 mt-1">
                  {tr(stat.note, locale)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default KpiStatsSection;
