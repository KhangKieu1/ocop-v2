import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { getLandingPage } from "@/lib/data/globals";
import { listArticles, mergeArticlesWithFallback } from "@/lib/data/articles";
import {
  listLegalDocs,
  mergeLegalDocsWithFallback,
} from "@/lib/data/legal-docs";
import { PolicyView } from "@/components/features/news/PolicyView";
import { parsePageParam } from "@/lib/pagination";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    doc?: string;
    level?: string;
    authority?: string;
    year?: string;
    q?: string;
    page?: string;
  }>;
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "vi" && locale !== "en") return {};
  const { page } = await searchParams;
  const landing = await getLandingPage("news-policy");

  return buildMetadata({
    title:
      landing?.seo?.title ||
      landing?.heading ||
      "Chính sách và cơ chế OCOP Việt Nam",
    description:
      landing?.seo?.description ||
      landing?.intro ||
      "Hệ thống văn bản quy phạm pháp luật, nghị định, thông tư về OCOP.",
    path: `/${locale}/tin-tuc-su-kien/chinh-sach-va-co-che`,
    seo: landing?.seo,
    noIndex: Boolean(page && Number(page) > 1),
  });
}

export default async function PolicyDocumentsPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  if (locale !== "vi" && locale !== "en") notFound();

  const { doc, level, authority, year, q, page } = await searchParams;
  if (doc) {
    redirect(`/${locale}/tin-tuc-su-kien/chinh-sach-va-co-che/${encodeURIComponent(doc)}`);
  }
  const currentPage = parsePageParam(page);
  const pageSize = 6;

  const [landing, docsResult, policyArticlesResult] = await Promise.all([
    getLandingPage("news-policy"),
    listLegalDocs({
      level,
      authority,
      year,
      q,
      page: currentPage,
      limit: pageSize,
    }),
    listArticles({
      kind: "NEWS",
      topic: "POLICY",
      limit: 6,
    }),
  ]);

  const isUnfilteredFirstPage =
    currentPage === 1 && !level && !authority && !year && !q;
  const displayDocs = isUnfilteredFirstPage
    ? mergeLegalDocsWithFallback(docsResult.docs, 5)
    : docsResult.docs;
  const displayArticles = isUnfilteredFirstPage
    ? mergeArticlesWithFallback(policyArticlesResult.docs, "NEWS", 2, "POLICY")
    : [];

  const breadcrumbs = buildBreadcrumbJsonLd([
    { name: "Trang chủ", url: `/${locale}` },
    { name: "Tin tức & Sự kiện", url: `/${locale}/tin-tuc-su-kien` },
    {
      name: "Chính sách & Cơ chế",
      url: `/${locale}/tin-tuc-su-kien/chinh-sach-va-co-che`,
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <PolicyView
        landing={landing}
        docs={displayDocs}
        totalDocs={Math.max(docsResult.totalDocs, displayDocs.length)}
        articles={displayArticles}
        currentPage={currentPage}
        pageSize={pageSize}
        level={level}
        authority={authority}
        year={year}
        query={q}
      />
    </>
  );
}
