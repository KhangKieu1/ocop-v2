import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getHome } from "@/lib/data/globals";
import { BlockRenderer } from "@/components/sections/BlockRenderer";
import {
  buildMetadata,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

interface PageProps {
  params: Promise<{ locale: string }> | { locale: string };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "vi" && locale !== "en") return {};

  const home = await getHome();
  return buildMetadata({
    title:
      locale === "en"
        ? "Vietnam OCOP Electronic Portal & Digital Magazine"
        : "Cổng thông tin điện tử OCOP Việt Nam",
    description:
      locale === "en"
        ? "Official Vietnam OCOP Portal — Connecting 3-to-5-star OCOP products, indigenous heritage, and global export markets."
        : "Chuyên trang thông tin điện tử OCOP Việt Nam - Kết nối sản phẩm OCOP đạt chuẩn 3-5 sao, lan tỏa văn hóa và câu chuyện nông sản Việt.",
    path: `/${locale}`,
    seo: home.seo,
  });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== "vi" && locale !== "en") {
    notFound();
  }

  const home = await getHome(locale);
  const orgJsonLd = buildOrganizationJsonLd();
  const websiteJsonLd = buildWebSiteJsonLd();

  return (
    <>
      <JsonLd data={orgJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <BlockRenderer blocks={home.layout} locale={locale} />
    </>
  );
}
