import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  listArticles,
  mergeArticlesWithFallback,
} from "@/lib/data/articles";
import { getLandingPage, listProvinces } from "@/lib/data/globals";
import { IntegrationListView } from "@/components/features/integration/IntegrationListView";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ pillar?: string; province?: string; page?: string }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  if (locale !== "vi" && locale !== "en") return {};
  const landing = await getLandingPage("integration-overview");
  return buildMetadata({
    title:
      landing?.seo?.title ||
      landing?.heading ||
      "OCOP Hội nhập kinh tế quốc tế",
    description:
      landing?.seo?.description ||
      landing?.intro ||
      "Nâng tầm vị thế nông sản và tinh hoa bản địa trên thị trường toàn cầu.",
    path: `/${locale}/ocop-hoi-nhap`,
    seo: landing?.seo,
    noIndex: (Number(sp.page) || 1) > 1 && Boolean(sp.pillar || sp.province),
  });
}

export default async function IntegrationOverviewPage({
  params,
  searchParams,
}: Props) {
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  if (locale !== "vi" && locale !== "en") notFound();

  const pageNum = Number(sp.page) || 1;
  const [landing, provinces, result] = await Promise.all([
    getLandingPage("integration-overview"),
    listProvinces(),
    listArticles({
      kind: "INTEGRATION",
      pillar: sp.pillar,
      province: sp.province,
      page: pageNum,
      limit: 6,
    }),
  ]);

  const displayDocs =
    pageNum === 1 && !sp.pillar && !sp.province
      ? mergeArticlesWithFallback(result.docs, "INTEGRATION", 6)
      : result.docs;

  return (
    <IntegrationListView
      landing={landing}
      result={{
        ...result,
        docs: displayDocs,
        totalDocs: Math.max(result.totalDocs, displayDocs.length),
      }}
      provinces={provinces}
      baseUrl={`/${locale}/ocop-hoi-nhap`}
      pageTitle="OCOP Hội nhập kinh tế quốc tế"
      pageDescription="Chiến lược xuất khẩu, rào cản kỹ thuật và chuyển đổi số đưa sản phẩm Việt vươn tầm thế giới."
      selectedPillar={sp.pillar}
      selectedProvince={sp.province}
      showPillarCards={!sp.pillar}
    />
  );
}
