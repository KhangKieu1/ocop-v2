import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { Badge } from "./Badge";
import { getDocPath } from "@/lib/paths";
import { DOC_TYPE_LABELS, LEVEL_LABELS } from "@/lib/data/legal-docs";
import type { LegalDocument, Media } from "@/payload-types";

export interface LegalDocRowProps {
  doc: LegalDocument;
  className?: string;
}

function resolvePdfHref(rawFile?: Media | string | null): string | null {
  if (!rawFile) return null;
  if (typeof rawFile === "string") return rawFile;
  if (typeof rawFile === "object") {
    return (
      rawFile.url ||
      (rawFile.filename
        ? `/api/media/file/${encodeURIComponent(rawFile.filename)}`
        : null)
    );
  }
  return null;
}

export function LegalDocRow({ doc, className = "" }: LegalDocRowProps) {
  const href = getDocPath("legal-documents", doc);

  const formattedDate = doc.issuedDate
    ? new Date(doc.issuedDate).toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : null;

  const docNumber = doc.documentNumber || doc.docNumber || "";
  const issuingAuthority = doc.issuer || doc.issuingAuthority || null;
  const docTypeText =
    doc.docTypeLabel ||
    (doc.docType ? DOC_TYPE_LABELS[doc.docType] || doc.docType : null) ||
    (doc.level && !(doc.level in LEVEL_LABELS) ? doc.level : null);
  const levelText =
    doc.levelLabel ||
    (doc.level && doc.level in LEVEL_LABELS ? LEVEL_LABELS[doc.level] : null);

  const pdfUrl = resolvePdfHref(doc.file || doc.pdfFile);

  return (
    <div
      className={`p-4 sm:p-5 rounded-xl bg-surface-container-lowest border border-surface-container hover:border-outline-variant hover:shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col md:flex-row md:items-center justify-between gap-4 group ${className}`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {docNumber && (
            <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded bg-surface-beige text-primary border border-surface-container">
              {docNumber}
            </span>
          )}
          {docTypeText && (
            <Badge variant="surface">
              <Tr text={docTypeText} />
            </Badge>
          )}
          {levelText && levelText !== docTypeText && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/8 text-primary">
              <Tr text={levelText} />
            </span>
          )}
          {formattedDate && (
            <span className="text-xs text-on-surface-variant font-body-sm">
              <Tr text={`Ban hành: ${formattedDate}`} />
            </span>
          )}
        </div>

        <h3 className="font-serif text-base sm:text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] line-clamp-2 leading-[1.42] py-[1px]">
          <LocaleLink href={href}>{doc.title}</LocaleLink>
        </h3>

        {issuingAuthority && (
          <p className="text-xs text-on-surface-variant/85 mt-2 font-body-sm flex flex-wrap items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-outline">
              account_balance
            </span>
            <span>
              <Tr text={`Cơ quan ban hành: ${issuingAuthority}`} />
            </span>
            {doc.signer && (
              <span>
                {" "}
                · <Tr text={`Người ký: ${doc.signer}`} />
              </span>
            )}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-surface-container">
        {pdfUrl && (
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-secondary font-body-sm text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border border-surface-container outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="material-symbols-outlined text-[16px]">
              download
            </span>
            <span>
              <Tr text="Tải PDF" />
            </span>
          </a>
        )}

        <LocaleLink
          href={href}
          className="h-9 px-4 rounded-lg bg-primary hover:bg-primary-action text-on-primary font-body-sm text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-2xs outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <span>
            <Tr text="Xem chi tiết" />
          </span>
          <span className="material-symbols-outlined text-[16px]">
            visibility
          </span>
        </LocaleLink>
      </div>
    </div>
  );
}

export default LegalDocRow;
