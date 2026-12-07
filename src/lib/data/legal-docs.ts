import { getCached } from "@/lib/cache";
import { mergeFeaturedItems } from "@/lib/merge-featured";
import { getPayloadClient } from "@/lib/payload";
import type { LegalDocument } from "@/payload-types";

export interface ListLegalDocsParams {
  level?: string;
  authority?: string;
  year?: string;
  q?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedLegalDocsResult {
  docs: LegalDocument[];
  totalDocs: number;
  totalPages: number;
  page: number;
  limit: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
}

export const DOC_TYPE_LABELS: Record<string, string> = {
  LUAT: "Luật",
  NGHI_DINH: "Nghị định",
  THONG_TU: "Thông tư",
  QUYET_DINH: "Quyết định",
  KE_HOACH: "Kế hoạch",
  KHAC: "Văn bản khác",
};

export const LEVEL_LABELS: Record<string, string> = {
  CENTRAL: "Trung ương",
  MINISTERIAL: "Bộ / Ngành",
  PROVINCIAL: "Địa phương",
};

const LABEL_TO_DOC_TYPE: Record<string, string> = {
  Luật: "LUAT",
  "Nghị định": "NGHI_DINH",
  "Thông tư": "THONG_TU",
  "Quyết định": "QUYET_DINH",
  "Kế hoạch": "KE_HOACH",
  "Chỉ thị": "KHAC",
  "Văn bản hướng dẫn": "KHAC",
  "Văn bản khác": "KHAC",
};

export function normalizeLegalDoc(raw: LegalDocument): LegalDocument {
  const docNumber = raw.documentNumber || raw.docNumber || "";
  const issuingAuthority = raw.issuer || raw.issuingAuthority || null;
  const pdfFile = raw.file || raw.pdfFile || null;

  const docTypeLabel = raw.docType
    ? DOC_TYPE_LABELS[raw.docType] || raw.docType
    : raw.level && !(raw.level in LEVEL_LABELS)
      ? raw.level
      : null;

  const levelLabel = raw.level
    ? LEVEL_LABELS[raw.level] || raw.level
    : null;

  return {
    ...raw,
    docNumber,
    documentNumber: docNumber,
    issuingAuthority,
    issuer: issuingAuthority,
    pdfFile,
    file: pdfFile,
    docTypeLabel: docTypeLabel || levelLabel,
    levelLabel,
  };
}

const fallbackLegalDocs: LegalDocument[] = [
  {
    id: "doc-fallback-1",
    title:
      "Cơ chế đặc thù tín dụng xanh cho hợp tác xã OCOP ứng dụng công nghệ số",
    slug: "co-che-dac-thu-tin-dung-xanh-cho-htx-ocop",
    docNumber: "NĐ 85/2026/NĐ-CP",
    documentNumber: "NĐ 85/2026/NĐ-CP",
    signer: "Thủ tướng Chính phủ",
    issuingAuthority: "Chính phủ",
    issuer: "Chính phủ",
    docType: "NGHI_DINH",
    docTypeLabel: "Nghị định",
    level: "CENTRAL",
    levelLabel: "Trung ương",
    issuedDate: "2026-10-01",
    effectiveDate: "2026-10-15",
  },
  {
    id: "doc-fallback-2",
    title: "Quy trình thẩm định, cấp, thu hồi Chứng nhận sản phẩm OCOP 4-5 sao",
    slug: "quy-trinh-tham-dinh-cap-thu-hoi-chung-nhan-ocop-4-5-sao",
    docNumber: "TT 12/2026/TT-BNNPTNT",
    documentNumber: "TT 12/2026/TT-BNNPTNT",
    signer: "Bộ trưởng Bộ NN&PTNT",
    issuingAuthority: "Bộ Nông nghiệp và PTNT",
    issuer: "Bộ Nông nghiệp và PTNT",
    docType: "THONG_TU",
    docTypeLabel: "Thông tư",
    level: "MINISTERIAL",
    levelLabel: "Bộ / Ngành",
    issuedDate: "2026-09-20",
    effectiveDate: "2026-11-01",
  },
  {
    id: "doc-fallback-3",
    title: "Phê duyệt Đề án Xúc tiến thương mại OCOP số giai đoạn 2026–2030",
    slug: "phe-duyet-de-an-xuc-tien-thuong-mai-ocop-so-2026-2030",
    docNumber: "QĐ 450/QĐ-BCT",
    documentNumber: "QĐ 450/QĐ-BCT",
    signer: "Bộ trưởng Bộ Công Thương",
    issuingAuthority: "Bộ Công Thương",
    issuer: "Bộ Công Thương",
    docType: "QUYET_DINH",
    docTypeLabel: "Quyết định",
    level: "MINISTERIAL",
    levelLabel: "Bộ / Ngành",
    issuedDate: "2026-10-05",
    effectiveDate: "2026-10-20",
  },
  {
    id: "doc-fallback-4",
    title:
      "Cơ chế hỗ trợ chuyển đổi bao bì thân thiện môi trường cho sản phẩm OCOP",
    slug: "co-che-ho-tro-chuyen-doi-bao-bi-than-thien-moi-truong",
    docNumber: "NĐ 72/2026/NĐ-CP",
    documentNumber: "NĐ 72/2026/NĐ-CP",
    signer: "Chính phủ",
    issuingAuthority: "Chính phủ",
    issuer: "Chính phủ",
    docType: "NGHI_DINH",
    docTypeLabel: "Nghị định",
    level: "CENTRAL",
    levelLabel: "Trung ương",
    issuedDate: "2026-09-15",
    effectiveDate: "2026-10-05",
  },
  {
    id: "doc-fallback-5",
    title:
      "Quy định bảo hộ Chỉ dẫn địa lý và Nhãn hiệu tập thể sản phẩm bản địa",
    slug: "quy-dinh-bao-ho-chi-dan-dia-ly-va-nhan-hieu-tap-the",
    docNumber: "TT 08/2026/TT-BVHTTDL",
    documentNumber: "TT 08/2026/TT-BVHTTDL",
    signer: "Bộ trưởng Bộ VHTT&DL",
    issuingAuthority: "Bộ Văn hóa, Thể thao và Du lịch",
    issuer: "Bộ Văn hóa, Thể thao và Du lịch",
    docType: "THONG_TU",
    docTypeLabel: "Thông tư",
    level: "MINISTERIAL",
    levelLabel: "Bộ / Ngành",
    issuedDate: "2026-09-10",
    effectiveDate: "2026-10-12",
  },
];

export async function listLegalDocs(
  params: ListLegalDocsParams = {},
): Promise<PaginatedLegalDocsResult> {
  const { level, authority, year, q, page = 1, limit = 6 } = params;

  const keyParts = [
    "legal-docs-db-v2",
    level || "all",
    authority || "all",
    year || "all",
    q || "all",
    String(page),
    String(limit),
  ];

  return getCached(
    keyParts,
    ["legal-docs"],
    async () => {
      const mappedDocType = level ? LABEL_TO_DOC_TYPE[level] || level : undefined;

      const getFallbackResult = () => {
        let filtered = [...fallbackLegalDocs];

        if (level) {
          filtered = filtered.filter(
            (d) =>
              d.docType === mappedDocType ||
              d.docTypeLabel === level ||
              d.level === level ||
              d.levelLabel === level,
          );
        }

        if (authority) {
          filtered = filtered.filter(
            (d) =>
              (d.issuingAuthority || d.issuer || "")
                .toLowerCase()
                .includes(authority.toLowerCase()),
          );
        }

        if (year) {
          filtered = filtered.filter(
            (d) =>
              (d.issuedDate && d.issuedDate.startsWith(year)) ||
              ((d.docNumber || d.documentNumber || "").includes(`/${year}/`) ||
                (d.docNumber || d.documentNumber || "").includes(year)),
          );
        }

        if (q) {
          const query = q.toLowerCase().trim();
          filtered = filtered.filter(
            (d) =>
              (d.docNumber || d.documentNumber || "")
                .toLowerCase()
                .includes(query) ||
              d.title.toLowerCase().includes(query) ||
              (d.issuingAuthority || d.issuer || "")
                .toLowerCase()
                .includes(query),
          );
        }

        const totalDocs = filtered.length;
        const totalPages = Math.max(1, Math.ceil(totalDocs / limit));
        const start = (page - 1) * limit;
        const docs = filtered.slice(start, start + limit).map(normalizeLegalDoc);

        return {
          docs,
          totalDocs,
          totalPages,
          page,
          limit,
          hasPrevPage: page > 1,
          hasNextPage: page < totalPages,
        };
      };

      const payload = await getPayloadClient();
      if (!payload) {
        return getFallbackResult();
      }

      try {
        const where: Record<string, unknown> = {
          _status: { equals: "published" },
        };

        if (level) {
          if (level in LEVEL_LABELS) {
            where.level = { equals: level };
          } else if (mappedDocType && mappedDocType in DOC_TYPE_LABELS) {
            where.docType = { equals: mappedDocType };
          }
        }

        if (authority) {
          where.issuer = { contains: authority };
        }

        if (q) {
          where.or = [
            { documentNumber: { contains: q } },
            { title: { contains: q } },
            { issuer: { contains: q } },
          ];
        }

        const res = await payload.find({
          collection: "legal-documents",
          where,
          locale: "vi",
          overrideAccess: false,
          depth: 1,
          sort: "-issuedDate",
          page,
          limit,
          select: {
            title: true,
            slug: true,
            documentNumber: true,
            excerpt: true,
            level: true,
            docType: true,
            issuedDate: true,
            effectiveDate: true,
            issuer: true,
            file: true,
          },
        });

        let docs = ((res.docs || []) as unknown as LegalDocument[]).map(
          normalizeLegalDoc,
        );

        if (year) {
          docs = docs.filter(
            (d) =>
              (d.issuedDate && d.issuedDate.startsWith(year)) ||
              (d.documentNumber && d.documentNumber.includes(year)),
          );
        }

        const isUnfilteredFirstPage =
          page === 1 && !level && !authority && !year && !q;

        if (docs.length === 0 && isUnfilteredFirstPage) {
          return getFallbackResult();
        }

        const totalDocs = year
          ? docs.length
          : (res as unknown as { totalDocs?: number }).totalDocs ?? docs.length;
        const totalPages = Math.max(1, Math.ceil(totalDocs / limit));

        return {
          docs,
          totalDocs,
          totalPages,
          page,
          limit,
          hasPrevPage: page > 1,
          hasNextPage: page < totalPages,
        };
      } catch {
        return getFallbackResult();
      }
    },
    3600,
  );
}

export async function getLegalDoc(
  slug: string,
  draft = false,
): Promise<LegalDocument | null> {
  const fetcher = async () => {
    const payload = await getPayloadClient();
    const findFallback = () =>
      fallbackLegalDocs.find(
        (d) =>
          d.slug === slug ||
          d.docNumber === slug ||
          d.documentNumber === slug,
      ) || null;

    if (!payload) {
      return findFallback();
    }

    try {
      const where: Record<string, unknown> = {
        or: [
          { slug: { equals: slug } },
          { documentNumber: { equals: slug } },
        ],
      };
      if (!draft) {
        where._status = { equals: "published" };
      }

      const res = await payload.find({
        collection: "legal-documents",
        where,
        locale: "vi",
        overrideAccess: false,
        depth: 1,
        limit: 1,
      });

      const found = res.docs?.[0] as unknown as LegalDocument | undefined;
      if (found) {
        return normalizeLegalDoc(found);
      }
      return findFallback();
    } catch {
      return findFallback();
    }
  };

  if (draft) {
    return fetcher();
  }

  return getCached(["legal-doc-v2", slug], ["legal-docs"], fetcher, 3600);
}

export function mergeLegalDocsWithFallback(
  docs: LegalDocument[],
  minCount: number,
): LegalDocument[] {
  return mergeFeaturedItems(
    [],
    docs,
    fallbackLegalDocs,
    Math.max(minCount, docs.length),
  );
}
