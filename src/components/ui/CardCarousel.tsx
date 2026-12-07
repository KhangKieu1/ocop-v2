"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { animateHorizontalScroll } from "@/lib/smooth-scroll";

export interface CardCarouselProps {
  children: React.ReactNode;
  itemCount: number;
  columns?: 3 | 4;
  alwaysCarousel?: boolean;
  showPageCounter?: boolean;
  className?: string;
}

const GAP_PX = 24;

/**
 * Hiển thị tối đa 3 hoặc 4 thẻ mỗi hàng; khi vượt quá số cột (hoặc bật alwaysCarousel)
 * thì trượt ngang kèm nút mũi tên trái/phải để giữ kích thước thẻ gọn đều.
 */
export function CardCarousel({
  children,
  itemCount,
  columns = 3,
  alwaysCarousel = false,
  showPageCounter = true,
  className = "",
}: CardCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const animIdRef = useRef<number | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(itemCount > columns);
  const [activePage, setActivePage] = useState(0);
  const [totalPages, setTotalPages] = useState(
    Math.max(1, Math.ceil(itemCount / columns)),
  );

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);

    const step = el.clientWidth + GAP_PX;
    if (step > 0) {
      const pages = Math.max(1, Math.round((el.scrollWidth + GAP_PX) / step));
      setTotalPages(pages);
      const current = Math.min(pages - 1, Math.round(el.scrollLeft / step));
      setActivePage(current);
    }
  }, []);

  useEffect(() => {
    if (!alwaysCarousel && itemCount <= columns) return;
    syncScrollState();

    const el = trackRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(syncScrollState);
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
      }
    };
  }, [alwaysCarousel, itemCount, columns, syncScrollState]);

  const scrollByPage = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth + GAP_PX;
    const targetLeft = el.scrollLeft + direction * step;
    animateHorizontalScroll(el, targetLeft, {
      animIdRef,
      onComplete: syncScrollState,
    });
  };

  const scrollToPage = (pageIndex: number) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth + GAP_PX;
    animateHorizontalScroll(el, pageIndex * step, {
      animIdRef,
      onComplete: syncScrollState,
    });
  };

  if (!alwaysCarousel && itemCount <= columns) {
    const staticGridCols =
      columns === 4
        ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

    return (
      <div className={`grid ${staticGridCols} gap-6 ${className}`}>
        {children}
      </div>
    );
  }

  const desktopColsClass =
    columns === 4
      ? "md:auto-cols-[calc((100%-48px)/3)] lg:auto-cols-[calc((100%-72px)/4)]"
      : "lg:auto-cols-[calc((100%-48px)/3)]";

  return (
    <div className={`relative ${className}`}>
      <div
        ref={trackRef}
        onScroll={syncScrollState}
        className={`grid grid-flow-col auto-cols-[85%] sm:auto-cols-[calc((100%-24px)/2)] ${desktopColsClass} gap-6 overflow-x-auto snap-x snap-proximity pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:snap-start`}
      >
        {children}
      </div>

      {/* Carousel Controls */}
      <div
        className={`mt-5 flex items-center gap-4 ${
          showPageCounter ? "justify-between" : "justify-end"
        }`}
      >
        {showPageCounter && (
          <div className="flex items-center gap-2" aria-label="Trang danh sách">
            {totalPages <= 8 &&
              Array.from({ length: totalPages }).map((_, idx) => {
                const isActive = idx === activePage;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToPage(idx)}
                    aria-label={`Chuyển đến nhóm ${idx + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                      isActive
                        ? "w-7 bg-accent"
                        : "w-2 bg-divider hover:bg-accent/60"
                    }`}
                  />
                );
              })}
            <span className="ml-1 text-xs font-medium text-on-surface-variant">
              {activePage + 1}/{totalPages}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            disabled={!canPrev}
            aria-label="Xem các mục trước"
            className="w-9 h-9 rounded-full border border-accent/45 bg-surface-beige text-primary inline-flex items-center justify-center shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40 hover:bg-accent hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-surface-beige disabled:hover:border-accent/45"
          >
            <span className="material-symbols-outlined text-[20px]">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            disabled={!canNext}
            aria-label="Xem các mục tiếp theo"
            className="w-9 h-9 rounded-full border border-accent/45 bg-surface-beige text-primary inline-flex items-center justify-center shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40 hover:bg-accent hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-surface-beige disabled:hover:border-accent/45"
          >
            <span className="material-symbols-outlined text-[20px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardCarousel;
