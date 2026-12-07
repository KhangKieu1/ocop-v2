"use client";

import React, { useState, useEffect, useRef } from "react";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";
import { MediaImage } from "./MediaImage";
import { VideoEmbedClient } from "./VideoEmbedClient";
import { animateVerticalScrollTo } from "@/lib/smooth-scroll";
import type { Article } from "@/payload-types";

export interface EmagazineViewClientProps {
  article: Article;
  breadcrumbs: BreadcrumbItem[];
  categoryLabel: string;
  magazineIssueLabel?: string;
  provinceName?: string;
  formattedDate?: string | null;
  defaultFullBleed?: boolean;
  children: React.ReactNode;
  footerSlot?: React.ReactNode;
}

interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export function EmagazineViewClient({
  article,
  breadcrumbs,
  categoryLabel,
  magazineIssueLabel = "Chuyên san Điện tử OCOP Việt Nam",
  provinceName,
  formattedDate,
  children,
  footerSlot,
}: EmagazineViewClientProps) {
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const scrollAnimRef = useRef<number | null>(null);
  const manualScrollLockUntilRef = useRef<number>(0);

  // Quét đề mục trong thân bài (#article-reader-body) để tạo Mục lục bấm cuộn
  useEffect(() => {
    const bodyEl = document.getElementById("article-reader-body");
    if (!bodyEl) return;

    const extracted: TocHeading[] = [];
    const headingNodes = Array.from(bodyEl.querySelectorAll("h2, h3, h4"));

    if (headingNodes.length > 0) {
      headingNodes.forEach((node, index) => {
        if (!node.id) {
          node.id = `muc-chuyen-de-${index + 1}`;
        }
        node.classList.add("scroll-mt-24");
        const text = (node.textContent || "").trim();
        if (text) {
          extracted.push({
            id: node.id,
            text,
            level: node.tagName.toLowerCase() === "h2" ? 2 : 3,
          });
        }
      });
    } else {
      const paragraphs = Array.from(bodyEl.querySelectorAll("p"));
      paragraphs.forEach((p, index) => {
        const strongEl = p.querySelector("strong, b");
        const fullText = (p.textContent || "").trim();
        const strongText = (strongEl?.textContent || "").trim();
        if (
          strongText &&
          strongText.length >= 6 &&
          strongText.length <= 95 &&
          fullText.startsWith(strongText) &&
          fullText.length <= strongText.length + 12
        ) {
          if (!p.id) {
            p.id = `muc-chuyen-de-${extracted.length + 1}`;
          }
          p.classList.add("scroll-mt-24");
          extracted.push({
            id: p.id,
            text: strongText,
            level: 2,
          });
        } else if (index === 0 && !p.id) {
          p.id = "noi-dung-mo-dau";
          p.classList.add("scroll-mt-24");
        }
      });
    }

    if (extracted.length === 0) {
      extracted.push(
        { id: "article-banner-top", text: "Tiêu đề & Tóm tắt", level: 2 },
        { id: "article-reader-body", text: "Nội dung bài viết", level: 2 },
      );
      if (footerSlot) {
        extracted.push({
          id: "article-footer-slot",
          text: "Thông tin ấn phẩm",
          level: 2,
        });
      }
    }

    setHeadings(extracted);
    if (extracted[0]) {
      setActiveId(extracted[0].id);
    }
  }, [article.id, footerSlot]);

  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < manualScrollLockUntilRef.current) return;

      if (headings.length > 0) {
        let current = headings[0].id;
        for (const h of headings) {
          const el = document.getElementById(h.id);
          if (el && el.getBoundingClientRect().top <= 160) {
            current = h.id;
          }
        }
        setActiveId(current);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  useEffect(() => {
    return () => {
      if (scrollAnimRef.current !== null) {
        cancelAnimationFrame(scrollAnimRef.current);
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    animateVerticalScrollTo(id, {
      navOffset: 92,
      animIdRef: scrollAnimRef,
      onStart: () => {
        manualScrollLockUntilRef.current = Date.now() + 800;
      },
      onComplete: () => {
        manualScrollLockUntilRef.current = 0;
      },
    });
  };

  return (
    <div>
      {/* =====================================================================
          BANNER ĐẦU TRANG CỐ ĐỊNH (GỌN CÂN ĐỐI, CHỮ SÁNG RÕ TRÊN NỀN TỐI)
          ===================================================================== */}
      <section
        id="article-banner-top"
        className="relative w-full min-h-[38vh] sm:min-h-[42vh] lg:min-h-[46vh] flex flex-col justify-between overflow-hidden bg-primary text-white mb-8 scroll-mt-20"
      >
        {article.coverImage ? (
          <div className="absolute inset-0">
            <MediaImage
              media={article.coverImage}
              fill
              priority
              sizes="100vw"
              className="w-full h-full"
              imageClassName="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-container to-primary" />
        )}

        {/* Gradient Emerald & Dark Overlay tăng tương phản chữ */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(1,36,23,0.72) 0%, rgba(1,45,29,0.68) 45%, rgba(1,28,18,0.92) 88%, rgba(1,22,14,0.98) 100%)",
          }}
        />

        {/* Subtle Inner Gold Frame */}
        <div className="hidden sm:block absolute inset-4 border border-accent/30 pointer-events-none z-10 rounded-lg" />

        {/* Top Breadcrumb Bar inside Banner */}
        <div className="relative z-20 max-w-[1360px] w-full mx-auto px-4 sm:px-8 pt-5">
          <div className="inline-flex max-w-full items-center px-3 py-1.5 rounded-full bg-black/35 border border-white/15 backdrop-blur-xs">
            <Breadcrumb items={breadcrumbs} variant="dark" />
          </div>
        </div>

        {/* Center-bottom Banner Typography */}
        <div className="relative z-20 max-w-[920px] w-full mx-auto px-4 sm:px-8 pt-6 pb-8 sm:pb-10 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3.5">
            <span className="px-3 py-1 rounded-full bg-accent/25 border border-accent text-tertiary-fixed-dim text-xs font-bold uppercase tracking-widest backdrop-blur-xs">
              {categoryLabel}
            </span>
            {provinceName && (
              <span className="px-3 py-1 rounded-full bg-black/35 border border-white/25 text-white text-xs font-semibold backdrop-blur-xs">
                {provinceName}
              </span>
            )}
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-white leading-[1.2] tracking-tight mb-3.5 drop-shadow-sm">
            {article.title}
          </h1>

          <div className="w-20 h-0.5 bg-accent mx-auto mb-3.5" />

          {article.excerpt && (
            <p className="font-serif italic text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed mb-4 line-clamp-3">
              {article.excerpt}
            </p>
          )}

          <div className="pt-3 border-t border-white/15 max-w-xl mx-auto flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-white/85">
            <span className="font-semibold text-tertiary-fixed-dim">
              {magazineIssueLabel}
            </span>
            {formattedDate && (
              <>
                <span aria-hidden="true">•</span>
                <time dateTime={article.publishedAt || ""}>
                  {formattedDate}
                </time>
              </>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          THÂN BÀI BÁO (CỘT TRÁI MỤC LỤC CUỘN ÊM - CỘT PHẢI NỘI DUNG)
          ===================================================================== */}
      <div className="w-[94%] xl:w-[88%] max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-10 items-start">
          <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 bg-surface-container-low rounded-2xl border border-surface-container p-4 sm:p-5 w-full">
            <div className="pb-2.5 mb-3 border-b border-surface-container text-xs font-bold uppercase tracking-wider text-primary">
              <span>Mục lục bài viết</span>
            </div>

            <ul className="space-y-1 text-xs sm:text-sm">
              {headings.map((h) => {
                const isActive = activeId === h.id;
                return (
                  <li key={h.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(h.id)}
                      className={`w-full text-left py-2 px-2.5 rounded-r-lg border-l-2 transition-all duration-300 ease-out cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                        h.level === 3 ? "pl-5 text-xs" : ""
                      } ${
                        isActive
                          ? "border-accent bg-accent/15 text-primary font-semibold"
                          : "border-transparent text-on-surface-variant hover:text-primary hover:bg-surface-container/60"
                      }`}
                    >
                      {h.text}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className="lg:col-span-8 xl:col-span-9 bg-surface-container-lowest rounded-3xl p-5 sm:p-8 md:p-12 border border-surface-container/80 shadow-xs">
            {article.videoUrl && (
              <div className="mb-8">
                <VideoEmbedClient
                  videoUrl={article.videoUrl}
                  title={article.title}
                  coverImage={article.coverImage}
                  aspectRatio="aspect-16/9"
                />
              </div>
            )}

            <div
              id="article-reader-body"
              className="prose-lg font-body-md text-on-surface editorial-dropcap scroll-mt-24"
            >
              {children}
            </div>

            {footerSlot && (
              <div id="article-footer-slot" className="scroll-mt-24">
                {footerSlot}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmagazineViewClient;
