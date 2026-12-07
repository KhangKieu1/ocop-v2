export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Cuộn ngang mượt bằng requestAnimationFrame (tránh xung đột CSS scroll-smooth + snap-mandatory).
 */
export function animateHorizontalScroll(
  element: HTMLElement,
  targetLeft: number,
  options?: {
    durationMs?: number;
    animIdRef?: { current: number | null };
    onComplete?: () => void;
  },
): void {
  const maxScroll = Math.max(0, element.scrollWidth - element.clientWidth);
  const clampedTarget = Math.max(0, Math.min(maxScroll, targetLeft));
  const startLeft = element.scrollLeft;
  const distance = clampedTarget - startLeft;

  if (options?.animIdRef && options.animIdRef.current !== null) {
    cancelAnimationFrame(options.animIdRef.current);
    options.animIdRef.current = null;
  }

  if (Math.abs(distance) < 2) {
    options?.onComplete?.();
    return;
  }

  if (prefersReducedMotion()) {
    element.scrollLeft = clampedTarget;
    options?.onComplete?.();
    return;
  }

  const duration =
    options?.durationMs ??
    Math.min(620, Math.max(380, Math.abs(distance) * 0.42));
  const startTime = performance.now();
  const prevSnap = element.style.scrollSnapType;
  element.style.scrollSnapType = "none";

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);
    element.scrollLeft = startLeft + distance * eased;

    if (progress < 1) {
      const id = requestAnimationFrame(step);
      if (options?.animIdRef) {
        options.animIdRef.current = id;
      }
    } else {
      element.style.scrollSnapType = prevSnap;
      if (options?.animIdRef) {
        options.animIdRef.current = null;
      }
      options?.onComplete?.();
    }
  };

  const id = requestAnimationFrame(step);
  if (options?.animIdRef) {
    options.animIdRef.current = id;
  }
}

/**
 * Cuộn dọc mượt bằng requestAnimationFrame tới phần tử mục tiêu
 * mà không thay đổi URL hash hay làm tăng lịch sử trình duyệt.
 */
export function animateVerticalScrollTo(
  targetId: string,
  options?: {
    navOffset?: number;
    animIdRef?: { current: number | null };
    onStart?: () => void;
    onComplete?: () => void;
    durationMs?: number;
  },
): number | null {
  if (typeof window === "undefined") return null;
  const target = document.getElementById(targetId);
  if (!target) return null;

  if (options?.animIdRef && options.animIdRef.current !== null) {
    cancelAnimationFrame(options.animIdRef.current);
    options.animIdRef.current = null;
  }

  const navOffset = options?.navOffset ?? 92;
  const startY = window.scrollY;
  const targetY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - navOffset,
  );
  const distance = targetY - startY;

  if (Math.abs(distance) < 4) {
    options?.onComplete?.();
    return null;
  }

  if (prefersReducedMotion()) {
    window.scrollTo(0, targetY);
    options?.onComplete?.();
    return null;
  }

  const duration =
    options?.durationMs ??
    Math.min(720, Math.max(360, Math.abs(distance) * 0.45));
  const startTime = performance.now();
  options?.onStart?.();

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      const id = requestAnimationFrame(step);
      if (options?.animIdRef) {
        options.animIdRef.current = id;
      }
    } else {
      if (options?.animIdRef) {
        options.animIdRef.current = null;
      }
      options?.onComplete?.();
    }
  };

  const id = requestAnimationFrame(step);
  if (options?.animIdRef) {
    options.animIdRef.current = id;
  }
  return duration;
}
