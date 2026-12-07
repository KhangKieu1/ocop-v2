import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
  className?: string;
}

export function Breadcrumb({
  items,
  variant = "light",
  className = "",
}: BreadcrumbProps) {
  const isDark = variant === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center text-sm font-body-sm ${
        isDark ? "text-white/75" : "text-on-surface-variant"
      } ${className}`}
    >
      <ol className="flex items-center flex-wrap gap-1.5 leading-none">
        <li className="inline-flex items-center">
          <LocaleLink
            href="/vi"
            className={`inline-flex items-center justify-center transition-colors leading-none ${
              isDark ? "text-accent hover:text-white" : "hover:text-primary"
            }`}
          >
            <span className="material-symbols-outlined text-[18px] leading-none">
              home
            </span>
            <span className="sr-only"><Tr text="Trang chủ" /></span>
          </LocaleLink>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <React.Fragment key={index}>
              <li
                className={`inline-flex items-center select-none leading-none ${
                  isDark ? "text-white/40" : "text-outline-variant"
                }`}
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-[15px] leading-none">
                  chevron_right
                </span>
              </li>
              <li className="inline-flex items-center min-w-0">
                {isLast || !item.href ? (
                  <span
                    className={`inline-flex items-center font-semibold max-w-[220px] md:max-w-md leading-snug ${
                      isDark ? "text-white" : "text-primary"
                    }`}
                    aria-current="page"
                  >
                    <span className="truncate"><Tr text={item.label} /></span>
                  </span>
                ) : (
                  <LocaleLink
                    href={item.href}
                    className={`inline-flex items-center transition-colors leading-snug ${
                      isDark ? "hover:text-white" : "hover:text-primary"
                    }`}
                  >
                    <Tr text={item.label} />
                  </LocaleLink>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
