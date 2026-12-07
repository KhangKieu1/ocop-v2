"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

/**
 * Giữ modal/lightbox được mount trong thời gian chạy transition đóng (~300ms)
 * để cả hiệu ứng mở và đóng đều diễn ra mượt mà.
 */
export function useAnimatedOpen(isOpen: boolean, durationMs = 300) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsVisible(true));
      });
      return () => cancelAnimationFrame(raf);
    }

    setIsVisible(false);
    if (prefersReducedMotion()) {
      setShouldRender(false);
      return;
    }

    const timer = setTimeout(() => setShouldRender(false), durationMs);
    return () => clearTimeout(timer);
  }, [isOpen, durationMs]);

  return { shouldRender, isVisible };
}
