import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { getLegalDoc, listLegalDocs } from "@/lib/data/legal-docs";
import { lookupRedirect } from "@/lib/redirects";
import { LegalDocDetailView } from "@/components/features/news/LegalDocDetailView";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const res = await listLegalDocs({ limit: 50 });
  return res.docs.map((d) => ({ slug: d.slug, locale: "vi" }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "vi" && locale !== "en") return {};

  const doc = await getLegalDoc(slug);
  if (!doc) return {};

  return buildMetadata({
    title: `${doc.docNumber ? `${doc.docNumber} — ` : ""}${doc.title}`,
    description: `${doc.title}${doc.issuingAuthority ? ` (${doc.issuingAuthority})` : ""}`,
    path: `/${locale}/tin-tuc-su-kien/chinh-sach-va-co-che/${slug}`,
  });
}

export default async function LegalDocDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (locale !== "vi" && locale !== "en") notFound();

  const doc = await getLegalDoc(slug);
  if (!doc) {
    const redirectUrl = await lookupRedirect(
      `/${locale}/tin-tuc-su-kien/chinh-sach-va-co-che/${slug}`,
    );
    if (redirectUrl) permanentRedirect(redirectUrl);
    notFound();
  }

  const allDocs = await listLegalDocs({ limit: 6 });
  const relatedDocs = allDocs.docs
    .filter((d) => d.slug !== doc.slug && d.id !== doc.id)
    .slice(0, 4);

  const docPath = `/${locale}/tin-tuc-su-kien/chinh-sach-va-co-che/${slug}`;
  const breadcrumbs = buildBreadcrumbJsonLd([
    { name: "Trang chủ", url: `/${locale}` },
    { name: "Tin tức & Sự kiện", url: `/${locale}/tin-tuc-su-kien` },
    {
      name: "Chính sách & Cơ chế",
      url: `/${locale}/tin-tuc-su-kien/chinh-sach-va-co-che`,
    },
    { name: doc.title, url: docPath },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <LegalDocDetailView doc={doc} relatedDocs={relatedDocs} />
    </>
  );
}
