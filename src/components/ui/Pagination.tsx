import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import type { PaginationInfo } from "@/lib/pagination";

export interface PaginationProps {
  pagination: PaginationInfo;
  baseUrl: string;
  searchParams?: Record<string, string | number | undefined>;
  className?: string;
}

export function Pagination({
  pagination,
  baseUrl,
  searchParams = {},
  className = "",
}: PaginationProps) {
  const {
    currentPage,
    totalItems,
    totalPages,
    hasPrevPage,
    hasNextPage,
    prevPage,
    nextPage,
  } = pagination;

  if (totalItems === 0) return null;

  const createPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, val]) => {
      if (val !== undefined && val !== "" && key !== "page") {
        params.set(key, String(val));
      }
    });
    if (pageNumber > 1) {
      params.set("page", String(pageNumber));
    }
    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  };

  const getPageNumbers = () => {
    const delta = 1;
    const range: number[] = [];
    const rangeWithDots: (number | string)[] = [];
    let prev: number | undefined;

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (prev !== undefined) {
        if (i - prev === 2) {
          rangeWithDots.push(prev + 1);
        } else if (i - prev !== 1) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      prev = i;
    });

    return rangeWithDots;
  };

  return (
    <nav
      aria-label="Phân trang"
      className={`mt-10 pt-6 border-t border-surface-container/70 flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}
    >
      {/* Left: Page progress dots + counter */}
      <div className="flex items-center gap-2.5 text-xs font-medium text-on-surface-variant">
        {totalPages <= 7 && (
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const isDotActive = idx + 1 === currentPage;
              return (
                <span
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    isDotActive ? "w-6 bg-accent" : "w-2 bg-divider"
                  }`}
                />
              );
            })}
          </div>
        )}
        <span>
          <Tr text="Trang" />{" "}
          <strong className="text-primary font-semibold">{currentPage}</strong>
          /{totalPages} · {totalItems} <Tr text="mục" />
        </span>
      </div>

      {/* Right: Page numbers & Prev/Next circular arrows */}
      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        {hasPrevPage && prevPage ? (
          <LocaleLink
            href={createPageUrl(prevPage)}
            className="w-9 h-9 rounded-full border border-accent/45 bg-surface-beige text-primary hover:bg-accent hover:border-accent transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center shadow-2xs outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label="Previous page"
          >
            <span className="material-symbols-outlined text-[18px]">
              chevron_left
            </span>
          </LocaleLink>
        ) : (
          <span
            className="w-9 h-9 rounded-full border border-accent/35 bg-surface-beige text-primary/35 cursor-not-allowed inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined text-[18px]">
              chevron_left
            </span>
          </span>
        )}

        {getPageNumbers().map((page, idx) => {
          if (page === "...") {
            return (
              <span
                key={`dots-${idx}`}
                className="w-8 h-9 flex items-center justify-center text-on-surface-variant text-xs select-none"
              >
                ...
              </span>
            );
          }

          const pageNum = Number(page);
          const isActive = pageNum === currentPage;

          return (
            <LocaleLink
              key={pageNum}
              href={createPageUrl(pageNum)}
              className={`min-w-9 h-9 px-2.5 rounded-full inline-flex items-center justify-center text-xs font-bold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                isActive
                  ? "bg-accent text-primary border border-accent shadow-xs"
                  : "border border-accent/40 bg-surface-container-lowest text-primary hover:bg-surface-beige hover:border-accent"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              {pageNum}
            </LocaleLink>
          );
        })}

        {hasNextPage && nextPage ? (
          <LocaleLink
            href={createPageUrl(nextPage)}
            className="w-9 h-9 rounded-full border border-accent/45 bg-surface-beige text-primary hover:bg-accent hover:border-accent transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center shadow-2xs outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label="Next page"
          >
            <span className="material-symbols-outlined text-[18px]">
              chevron_right
            </span>
          </LocaleLink>
        ) : (
          <span
            className="w-9 h-9 rounded-full border border-accent/35 bg-surface-beige text-primary/35 cursor-not-allowed inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined text-[18px]">
              chevron_right
            </span>
          </span>
        )}
      </div>
    </nav>
  );
}

export default Pagination;
