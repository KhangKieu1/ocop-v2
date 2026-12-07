import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  listArticles,
  mergeArticlesWithFallback,
} from "@/lib/data/articles";
import { getLandingPage, listProvinces } from "@/lib/data/globals";
import { StoriesListView } from "@/components/features/stories/StoriesListView";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ province?: string; page?: string }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  if (locale !== "vi" && locale !== "en") return {};
  const landing = await getLandingPage("stories-landing");
  return buildMetadata({
    title:
      landing?.seo?.title ||
      landing?.heading ||
      "Câu chuyện OCOP – Hồn sản phẩm",
    description:
      landing?.seo?.description ||
      landing?.intro ||
      "Khám phá văn hóa bản địa, ký sự điền dã và hành trình khởi nghiệp của các chủ thể.",
    path: `/${locale}/cau-chuyen-ocop`,
    seo: landing?.seo,
    noIndex: (Number(sp.page) || 1) > 1 && Boolean(sp.province),
  });
}

export default async function StoriesOverviewPage({
  params,
  searchParams,
}: Props) {
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  if (locale !== "vi" && locale !== "en") notFound();

  const pageNum = Number(sp.page) || 1;
  const [landing, provinces, result] = await Promise.all([
    getLandingPage("stories-landing"),
    listProvinces(),
    listArticles({
      kind: "STORY",
      province: sp.province,
      page: pageNum,
      limit: 6,
    }),
  ]);

  const displayDocs =
    pageNum === 1 && !sp.province
      ? mergeArticlesWithFallback(result.docs, "STORY", 6)
      : result.docs;

  return (
    <StoriesListView
      landing={landing}
      result={{
        ...result,
        docs: displayDocs,
        totalDocs: Math.max(result.totalDocs, displayDocs.length),
      }}
      provinces={provinces}
      baseUrl={`/${locale}/cau-chuyen-ocop`}
      pageTitle="Câu chuyện OCOP – Hồn sản phẩm"
      pageDescription="Đi sâu vào phần hồn của mỗi sản phẩm: văn hóa bản địa, ký sự điền dã và những thước phim tài liệu sống động."
      selectedProvince={sp.province}
    />
  );
}
