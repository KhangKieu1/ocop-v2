import React from "react";
import Link from "next/link";
import type { QuickLinksBlock } from "@/payload-types";
import { type AppLocale, localizeHref, tr } from "@/lib/i18n";

export interface QuickLinksSectionProps {
  block: QuickLinksBlock;
  locale?: AppLocale;
}

export function QuickLinksSection({
  block,
  locale = "vi",
}: QuickLinksSectionProps) {
  const items = block.items || [];

  if (items.length === 0) return null;

  return (
    <section className="w-full bg-surface-container-lowest py-10 sm:py-14 border-b border-surface-container/60">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 pb-6 sm:pb-8">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">
              {tr("Khám phá hệ sinh thái OCOP Việt Nam", locale)}
            </h2>
            <p className="font-body-md text-on-surface-variant mt-1.5 sm:mt-2 max-w-2xl text-sm md:text-base">
              {tr(
                "Tra cứu nhanh theo dòng sản phẩm đặc trưng, câu chuyện chủ thể và văn hóa bản địa.",
                locale,
              )}
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant/80">
            <span className="material-symbols-outlined text-primary text-[18px]">
              verified
            </span>
            <span>{tr("Dữ liệu xác thực cấp Quốc gia", locale)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {items.map((item, idx) => {
            const iconName = item.icon || "star";

            return (
              <Link
                key={item.id || idx}
                href={localizeHref(item.href, locale)}
                className="group bg-surface-container-low/60 hover:bg-surface-container-low rounded-xl p-4 sm:p-6 flex flex-col items-center text-center shadow-2xs hover:shadow-sm border border-surface-container transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-2.5 sm:mb-4 group-hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <span className="material-symbols-outlined text-[22px] sm:text-[28px]">
                    {iconName}
                  </span>
                </div>
                <h3 className="font-serif text-sm sm:text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] leading-snug">
                  {tr(item.label, locale)}
                </h3>
                {item.description && (
                  <p className="font-body-sm text-[11.5px] sm:text-xs md:text-sm text-on-surface-variant mt-1 sm:mt-2 line-clamp-2">
                    {tr(item.description, locale)}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default QuickLinksSection;
