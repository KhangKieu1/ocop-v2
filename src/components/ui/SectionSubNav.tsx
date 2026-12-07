"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppLocale } from "@/components/providers/LocaleProvider";
import { localizeHref, tr } from "@/lib/i18n";

export interface SubNavTab {
  label: string;
  href: string;
  exact?: boolean;
  active?: boolean;
}

export interface SectionSubNavProps {
  tabs: SubNavTab[];
  ariaLabel: string;
}

export function SectionSubNav({ tabs, ariaLabel }: SectionSubNavProps) {
  const pathname = usePathname() || "";
  const locale = useAppLocale();

  return (
    <div className="w-full bg-surface-container-low/90 border-b border-surface-container">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-2.5 no-scrollbar"
          aria-label={tr(ariaLabel, locale)}
        >
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-secondary pr-2 mr-1 border-r border-surface-container shrink-0">
            <span className="material-symbols-outlined text-[15px] text-accent">
              bookmark
            </span>
            <span>{tr("Chuyên mục", locale)}</span>
          </span>
          {tabs.map((tab) => {
            const targetHref = localizeHref(tab.href, locale);
            const isActive =
              typeof tab.active === "boolean"
                ? tab.active
                : tab.exact
                  ? pathname === targetHref
                  : pathname.startsWith(targetHref);

            return (
              <Link
                key={targetHref}
                href={targetHref}
                aria-current={isActive ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold leading-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                  isActive
                    ? "bg-primary text-on-primary shadow-2xs"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest"
                }`}
              >
                {tr(tab.label, locale)}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default SectionSubNav;
