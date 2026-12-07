"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import type { LegalDocument } from "@/payload-types";
import { useAppLocale } from "@/components/providers/LocaleProvider";
import { localizeHref, tr } from "@/lib/i18n";
import { useAnimatedOpen } from "@/hooks/useAnimatedOpen";

export interface LegalDocPreviewModalClientProps {
  doc: LegalDocument;
  pdfUrl: string | null;
  detailHref: string;
  formattedDate: string | null;
}

export function LegalDocPreviewModalClient({
  doc,
  pdfUrl,
  detailHref,
  formattedDate,
}: LegalDocPreviewModalClientProps) {
  const locale = useAppLocale();
  const isEn = locale === "en";
  const [open, setOpen] = useState(false);
  const { shouldRender, isVisible } = useAnimatedOpen(open, 280);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="h-9 px-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-body-sm text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border border-surface-container cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <span className="material-symbols-outlined text-[16px] text-accent">
          picture_as_pdf
        </span>
        <span>{tr("Xem nhanh", locale)}</span>
      </button>

      {shouldRender && (
        <div
          className={`fixed inset-0 z-[1200] bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 ocop-modal-backdrop ${
            isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setOpen(false)}
        >
          <div
            className={`w-full max-w-4xl max-h-[88vh] bg-surface-container-lowest rounded-2xl border border-surface-container shadow-2xl flex flex-col overflow-hidden ocop-modal-panel ${
              isVisible
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-3 scale-[0.985]"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 bg-primary text-white flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-tertiary-fixed-dim font-mono mb-0.5">
                  <span>{doc.docNumber}</span>
                  {doc.level && <span>• {tr(doc.level, locale)}</span>}
                  {formattedDate && (
                    <span>
                      • {isEn ? "Issued:" : "Ban hành:"} {formattedDate}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-white truncate">
                  {doc.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer"
                aria-label={tr("Đóng cửa sổ xem trước", locale)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>

            {/* Modal Body: Inline PDF Iframe or Administrative Document Sheet */}
            <div className="flex-1 overflow-y-auto bg-surface p-4 sm:p-6">
              {pdfUrl ? (
                <iframe
                  src={pdfUrl}
                  title={doc.title}
                  className="w-full h-[65vh] rounded-xl border border-surface-container bg-white"
                />
              ) : (
                <div className="max-w-2xl mx-auto bg-white rounded-xl border border-surface-container shadow-xs p-6 sm:p-10 text-on-surface font-body-md">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center pb-6 mb-6 border-b border-surface-container text-xs sm:text-sm">
                    <div>
                      <p className="font-bold uppercase text-primary">
                        {doc.issuingAuthority
                          ? tr(doc.issuingAuthority, locale)
                          : tr("CƠ QUAN BAN HÀNH", locale)}
                      </p>
                      <p className="font-mono text-xs text-on-surface-variant mt-1">
                        {isEn ? "No.:" : "Số:"} {doc.docNumber}
                      </p>
                    </div>
                    <div>
                      <p className="font-bold uppercase text-primary">
                        {tr("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", locale)}
                      </p>
                      <p className="font-semibold text-xs text-on-surface-variant mt-1 underline underline-offset-4">
                        {tr("Độc lập - Tự do - Hạnh phúc", locale)}
                      </p>
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-surface-beige text-primary font-bold text-xs uppercase tracking-wider mb-2">
                      {doc.level
                        ? tr(doc.level, locale)
                        : isEn
                          ? "Regulatory Document"
                          : "Văn bản quy phạm"}
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-primary leading-snug">
                      {doc.title}
                    </h4>
                  </div>

                  <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed bg-surface-container-low/60 p-4 rounded-xl border border-surface-container">
                    <p>
                      <strong className="text-primary">
                        {isEn ? "Document No.:" : "Số hiệu văn bản:"}
                      </strong>{" "}
                      {doc.docNumber}
                    </p>
                    {doc.issuingAuthority && (
                      <p>
                        <strong className="text-primary">
                          {isEn ? "Issuing Authority:" : "Cơ quan ban hành:"}
                        </strong>{" "}
                        {doc.issuingAuthority}
                      </p>
                    )}
                    {doc.signer && (
                      <p>
                        <strong className="text-primary">
                          {isEn ? "Signer:" : "Người ký:"}
                        </strong>{" "}
                        {doc.signer}
                      </p>
                    )}
                    {formattedDate && (
                      <p>
                        <strong className="text-primary">
                          {isEn ? "Date Issued:" : "Ngày ban hành:"}
                        </strong>{" "}
                        {formattedDate}
                      </p>
                    )}
                    <p className="pt-2 border-t border-surface-container text-xs italic">
                      {isEn
                        ? "This regulatory document specifies OCOP evaluation criteria, trade promotion support mechanisms, and sustainable value chain governance nationwide."
                        : "Văn bản quy định chi tiết quy chuẩn thẩm định, cơ chế hỗ trợ xúc tiến thương mại và phát triển bền vững chuỗi giá trị sản phẩm OCOP trên phạm vi toàn quốc."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 bg-surface-container-lowest border-t border-surface-container flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-on-surface-variant">
                {isEn
                  ? "Vietnam OCOP Policy & Legal Document Archive"
                  : "Kho lưu trữ Văn bản Chính sách OCOP Việt Nam"}
              </span>
              <div className="flex items-center gap-2">
                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary text-xs font-semibold inline-flex items-center gap-1.5 border border-surface-container"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      download
                    </span>
                    <span>
                      {isEn ? "Download Original PDF" : "Tải bản gốc PDF"}
                    </span>
                  </a>
                )}
                <Link
                  href={localizeHref(detailHref, locale)}
                  onClick={() => setOpen(false)}
                  className="h-9 px-4 rounded-lg bg-primary hover:bg-primary-action text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>
                    {isEn ? "Open Full Page" : "Mở trang chi tiết"}
                  </span>
                  <span className="material-symbols-outlined text-[16px]">
                    open_in_new
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default LegalDocPreviewModalClient;
