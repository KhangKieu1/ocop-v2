"use client";

import React, { useState } from "react";
import { useAppLocale } from "@/components/providers/LocaleProvider";
import { tr } from "@/lib/i18n";

export interface ArticleReaderToolbarClientProps {
  targetId?: string;
}

type FontScale = "sm" | "md" | "lg";

export function ArticleReaderToolbarClient({
  targetId = "article-reader-body",
}: ArticleReaderToolbarClientProps) {
  const locale = useAppLocale();
  const [scale, setScale] = useState<FontScale>("md");

  const applyScale = (next: FontScale) => {
    setScale(next);
    const el = document.getElementById(targetId);
    if (!el) return;
    el.classList.remove("reader-scale-sm", "reader-scale-md", "reader-scale-lg");
    el.classList.add(`reader-scale-${next}`);
  };

  return (
    <div
      className="inline-flex items-center gap-1 bg-surface-container-low/90 border border-surface-container rounded-xl px-2 py-1.5 w-fit"
      role="group"
      aria-label={tr("Cỡ chữ đọc bài", locale)}
    >
      <button
        type="button"
        onClick={() => applyScale("sm")}
        title={tr("Chữ vừa", locale)}
        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
          scale === "sm"
            ? "bg-primary text-white shadow-2xs"
            : "text-on-surface-variant hover:text-primary hover:bg-white"
        }`}
      >
        A-
      </button>
      <button
        type="button"
        onClick={() => applyScale("md")}
        title={tr("Chữ mặc định", locale)}
        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
          scale === "md"
            ? "bg-primary text-white shadow-2xs"
            : "text-on-surface-variant hover:text-primary hover:bg-white"
        }`}
      >
        A
      </button>
      <button
        type="button"
        onClick={() => applyScale("lg")}
        title={tr("Chữ lớn", locale)}
        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
          scale === "lg"
            ? "bg-primary text-white shadow-2xs"
            : "text-on-surface-variant hover:text-primary hover:bg-white"
        }`}
      >
        A+
      </button>
    </div>
  );
}

export default ArticleReaderToolbarClient;
