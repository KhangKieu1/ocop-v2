import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { CardCarousel } from "@/components/ui/CardCarousel";
import { RichText } from "@/components/ui/RichText";
import { NewsSubNav } from "./NewsSubNav";
import { getDocPath } from "@/lib/paths";
import type { LegalDocument, Media } from "@/payload-types";

export interface LegalDocDetailViewProps {
  doc: LegalDocument;
  relatedDocs?: LegalDocument[];
}

type ExtendedLegalDoc = LegalDocument & {
  documentNumber?: string | null;
  issuer?: string | null;
  excerpt?: string | null;
  content?: Record<string, unknown> | null;
  file?: Media | string | null;
};

const LEVEL_LABELS: Record<string, string> = {
  CENTRAL: "Trung ương",
  MINISTERIAL: "Bộ / Ngành",
  PROVINCIAL: "Địa phương (Tỉnh / Thành phố)",
};

function formatDateVi(value?: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

const DOC_TYPE_MAP: Record<string, string> = {
  LUAT: "Luật",
  NGHI_DINH: "Nghị định",
  THONG_TU: "Thông tư",
  QUYET_DINH: "Quyết định",
  KE_HOACH: "Kế hoạch",
  KHAC: "Văn bản khác",
};

function resolvePdfUrl(rawFile?: Media | string | null): string | null {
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

export function LegalDocDetailView({
  doc,
  relatedDocs = [],
}: LegalDocDetailViewProps) {
  const ext = doc as ExtendedLegalDoc;
  const docNumber = doc.documentNumber || doc.docNumber || ext.documentNumber || "Văn bản OCOP";
  const issuingAuthority =
    doc.issuer || doc.issuingAuthority || ext.issuer || "Cơ quan ban hành";
  const docTypeLabel = doc.docType ? DOC_TYPE_MAP[doc.docType] || doc.docType : null;
  const levelLabel = docTypeLabel
    ? `${docTypeLabel}${doc.level && LEVEL_LABELS[doc.level] ? ` • ${LEVEL_LABELS[doc.level]}` : ""}`
    : doc.level
      ? LEVEL_LABELS[doc.level] || doc.level
      : "Văn bản quy phạm";
  const formattedIssued = formatDateVi(doc.issuedDate);
  const formattedEffective = formatDateVi(doc.effectiveDate);
  const pdfUrl = resolvePdfUrl(doc.file || doc.pdfFile || ext.file);

  const breadcrumbs = [
    { label: "Tin tức & Sự kiện", href: "/vi/tin-tuc-su-kien" },
    {
      label: "Chính sách & Cơ chế",
      href: "/vi/tin-tuc-su-kien/chinh-sach-va-co-che",
    },
    { label: docNumber },
  ];

  return (
    <article className="w-full bg-surface pb-20">
      <NewsSubNav />

      {/* Top Breadcrumb */}
      <div className="border-b border-surface-container/60 bg-surface-container-low/50">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <Breadcrumb items={breadcrumbs} />
        </div>
      </div>

      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Main Document Card */}
        <div className="bg-surface-container-lowest rounded-3xl border border-surface-container/80 shadow-xs overflow-hidden">
          {/* Header Banner */}
          <div className="bg-gradient-to-br from-[#012d1d] via-[#133828] to-[#1b4332] text-white px-6 sm:px-10 py-8 border-b-2 border-accent/40">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-accent text-primary">
                {docNumber}
              </span>
              <Badge variant="outline" className="border-white/30 text-white bg-white/10">
                <Tr text={levelLabel} />
              </Badge>
              {formattedIssued && (
                <span className="text-xs text-white/80 font-body-sm">
                  Ban hành: {formattedIssued}
                </span>
              )}
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug tracking-tight">
              {doc.title}
            </h1>
          </div>

          {/* Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-6 sm:px-10 py-5 bg-surface-beige/70 border-b border-surface-container text-xs sm:text-sm">
            <div>
              <span className="text-on-surface-variant block text-xs mb-0.5">
                Số hiệu văn bản
              </span>
              <span className="font-mono font-bold text-primary">
                {docNumber}
              </span>
            </div>
            <div>
              <span className="text-on-surface-variant block text-xs mb-0.5">
                Cơ quan ban hành
              </span>
              <span className="font-semibold text-primary">
                {issuingAuthority}
              </span>
            </div>
            <div>
              <span className="text-on-surface-variant block text-xs mb-0.5">
                Người ký
              </span>
              <span className="font-semibold text-primary">
                {doc.signer || "Đại diện cơ quan ban hành"}
              </span>
            </div>
            <div>
              <span className="text-on-surface-variant block text-xs mb-0.5">
                Hiệu lực thi hành
              </span>
              <span className="font-semibold text-secondary">
                {formattedEffective
                  ? `Từ ${formattedEffective}`
                  : formattedIssued
                    ? `Từ ${formattedIssued}`
                    : "Đang có hiệu lực"}
              </span>
            </div>
          </div>

          {/* Document Body */}
          <div className="px-6 sm:px-10 py-8 sm:py-10">
            {ext.content && Object.keys(ext.content).length > 0 ? (
              <RichText content={ext.content} />
            ) : (
              <div className="space-y-6 text-on-surface font-body-md leading-relaxed">
                {/* Quốc hiệu tiêu ngữ */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center pb-6 border-b border-surface-container text-xs sm:text-sm">
                  <div>
                    <p className="font-bold uppercase text-primary">
                      {issuingAuthority}
                    </p>
                    <p className="font-mono text-xs text-on-surface-variant mt-1">
                      Số: {docNumber}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold uppercase text-primary">
                      CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
                    </p>
                    <p className="font-semibold text-xs text-on-surface-variant mt-1 underline underline-offset-4">
                      Độc lập - Tự do - Hạnh phúc
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-low/60 p-5 sm:p-6 rounded-2xl border border-surface-container space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-secondary block">
                    Trích yếu nội dung văn bản
                  </span>
                  <p className="text-base sm:text-lg font-serif font-semibold text-primary leading-relaxed">
                    {ext.excerpt || doc.title}
                  </p>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-on-surface-variant">
                  <h2 className="font-serif text-xl font-bold text-primary">
                    1. Phạm vi điều chỉnh &amp; Đối tượng áp dụng
                  </h2>
                  <p>
                    Văn bản <strong>{docNumber}</strong> quy định chi tiết tiêu
                    chí, quy trình tổ chức thực hiện, cơ chế hỗ trợ nguồn lực và
                    trách nhiệm phối hợp giữa các cơ quan quản lý nhà nước, tổ
                    chức kinh tế tập thể, hợp tác xã, doanh nghiệp nhỏ và vừa
                    cùng các chủ thể tham gia Chương trình Mỗi xã một sản phẩm
                    (OCOP) trên phạm vi toàn quốc.
                  </p>

                  <h2 className="font-serif text-xl font-bold text-primary pt-2">
                    2. Nội dung trọng tâm triển khai
                  </h2>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      Chuẩn hóa hồ sơ năng lực, quy trình kiểm soát chất lượng,
                      an toàn thực phẩm và truy xuất nguồn gốc sản phẩm OCOP
                      theo hạng sao.
                    </li>
                    <li>
                      Khuyến khích ứng dụng công nghệ số, thương mại điện tử,
                      chuyển đổi xanh và bảo hộ sở hữu trí tuệ gắn với chỉ dẫn
                      địa lý bản địa.
                    </li>
                    <li>
                      Tăng cường xúc tiến thương mại, kết nối cung cầu trong nước
                      và mở rộng thị trường xuất khẩu cho sản phẩm OCOP tiêu
                      biểu.
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* Action Footer inside Card */}
            <div className="mt-8 pt-6 border-t border-surface-container flex flex-wrap items-center justify-between gap-4">
              <LocaleLink
                href="/vi/tin-tuc-su-kien/chinh-sach-va-co-che"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <span className="material-symbols-outlined text-[18px]">
                  arrow_back
                </span>
                <span>Về kho Chính sách &amp; Cơ chế</span>
              </LocaleLink>

              {pdfUrl && (
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-action text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    download
                  </span>
                  <span>Tải văn bản gốc (PDF)</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Related Policy Documents */}
        {relatedDocs.length > 0 && (
          <section className="mt-10 pt-8 border-t border-surface-container">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <span className="font-label-md text-xs text-secondary font-bold uppercase tracking-wider block">
                  VĂN BẢN CÙNG CHUYÊN MỤC
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-1">
                  Chính sách &amp; Văn bản liên quan
                </h2>
              </div>
              <LocaleLink
                href="/vi/tin-tuc-su-kien/chinh-sach-va-co-che"
                className="text-xs sm:text-sm font-semibold text-primary hover:text-secondary transition-colors duration-250"
              >
                Xem tất cả →
              </LocaleLink>
            </div>

            <CardCarousel
              itemCount={relatedDocs.length}
              columns={4}
              alwaysCarousel
              showPageCounter={false}
            >
              {relatedDocs.map((rel) => {
                const relHref = getDocPath("legal-documents", rel);
                const relNumber =
                  rel.docNumber ||
                  (rel as ExtendedLegalDoc).documentNumber ||
                  "";
                const relDate = formatDateVi(rel.issuedDate);

                return (
                  <LocaleLink
                    key={rel.id || rel.slug}
                    href={relHref}
                    className="group p-4 rounded-2xl bg-surface-container-lowest border border-surface-container/80 hover:border-accent hover:shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between gap-2 h-full outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs mb-1.5 flex-wrap">
                        {relNumber && (
                          <span className="font-mono font-semibold px-2 py-0.5 rounded bg-surface-beige text-primary border border-surface-container">
                            {relNumber}
                          </span>
                        )}
                        {relDate && (
                          <span className="text-on-surface-variant">
                            {relDate}
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-sm sm:text-base font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] line-clamp-2 leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-secondary inline-flex items-center gap-1 pt-2 mt-auto border-t border-surface-container/50">
                      <span>Xem chi tiết</span>
                      <span className="material-symbols-outlined text-[15px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                        arrow_forward
                      </span>
                    </span>
                  </LocaleLink>
                );
              })}
            </CardCarousel>
          </section>
        )}
      </div>
    </article>
  );
}

export default LegalDocDetailView;
