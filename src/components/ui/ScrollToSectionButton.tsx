"use client";

import React, { useEffect, useRef } from "react";
import { animateVerticalScrollTo } from "@/lib/smooth-scroll";

export interface ScrollToSectionButtonProps {
  targetId: string;
  navOffset?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Nút cuộn mượt đến một vùng trên cùng trang mà không gắn #hash vào URL,
 * tránh phát sinh thêm bước lịch sử khiến người dùng phải bấm Back 2 lần.
 */
export function ScrollToSectionButton({
  targetId,
  navOffset = 92,
  className = "",
  children,
}: ScrollToSectionButtonProps) {
  const animIdRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() =>
        animateVerticalScrollTo(targetId, {
          navOffset,
          animIdRef,
        })
      }
      className={className}
    >
      {children}
    </button>
  );
}

export default ScrollToSectionButton;
