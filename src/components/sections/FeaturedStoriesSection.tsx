import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ActionArrowLink } from "@/components/ui/ActionArrowLink";
import { MediaImage } from "@/components/ui/MediaImage";
import { Badge } from "@/components/ui/Badge";
import { getDocPath } from "@/lib/paths";
import { listArticles } from "@/lib/data/articles";
import { mergeFeaturedItems } from "@/lib/merge-featured";
import type { FeaturedStoriesBlock, Article, Province } from "@/payload-types";
import { type AppLocale, localizeHref, tr } from "@/lib/i18n";

export interface FeaturedStoriesSectionProps {
  block: FeaturedStoriesBlock;
  locale?: AppLocale;
}

const fallbackStories: Article[] = [
  {
    id: "story-fallback-1",
    title: "Hồn đất hóa gốm: Trầm tích văn hóa 600 năm Chu Đậu vươn ra thế giới",
    slug: "hon-dat-hoa-gom-tram-tich-van-hoa-600-nam-chu-dau",
    kind: "STORY",
    topic: "CULTURE",
    publishedAt: "2026-11-10T14:00:00Z",
    excerpt:
      "Ký sự đi sâu vào kỹ thuật làm men tro trấu tự nhiên thuần khiết và hành trình phục dựng dòng gốm ngự dụng lừng danh thời Lê - Mạc.",
    coverImage: "/anh_phong_canh.webp",
    readingMinutes: 9,
    province: {
      id: "p-hd",
      name: "Hải Dương",
      slug: "hai-duong",
      code: "HD",
      region: "BAC",
    },
  },
  {
    id: "story-fallback-2",
    title: "Huyền thoại Sâm Ngọc Linh: Báu vật đại ngàn dưới tán rừng nguyên sinh",
    slug: "huyen-thoai-sam-ngoc-linh-bau-vat-dai-ngan",
    kind: "STORY",
    topic: "REPORTAGE",
    publishedAt: "2026-11-08T16:30:00Z",
    excerpt:
      "Thước phim phóng sự tài liệu sống động về cuộc sống gìn giữ cây sâm quý của đồng bào Xơ Đăng trên đỉnh núi sương mù Ngọc Linh.",
    coverImage: "/anh_phong_canh.webp",
    readingMinutes: 11,
    province: {
      id: "p-kt",
      name: "Kon Tum",
      slug: "kon-tum",
      code: "KT",
      region: "TRUNG",
    },
  },
  {
    id: "story-fallback-3",
    title: "Người giữ hồn thổ cẩm Mỹ Nghiệp: Dệt khát vọng từ khung cửi trăm năm",
    slug: "nguoi-giu-hon-tho-cam-my-nghiep-det-khat-vong",
    kind: "STORY",
    topic: "JOURNEY",
    publishedAt: "2026-11-04T11:00:00Z",
    excerpt:
      "Hành trình khởi nghiệp đầy trăn trở của những nghệ nhân Chăm đưa hoa văn cổ truyền vào các bộ sưu tập thời trang hiện đại đạt chuẩn OCOP.",
    coverImage: "/anh_phong_canh.webp",
    readingMinutes: 7,
    province: {
      id: "p-nt",
      name: "Ninh Thuận",
      slug: "ninh-thuan",
      code: "NT",
      region: "NAM",
    },
  },
];

export async function FeaturedStoriesSection({
  block,
  locale = "vi",
}: FeaturedStoriesSectionProps) {
  const heading = block.heading || "Câu chuyện OCOP nổi bật";
  const rawStories = (block.pinned || []).filter(
    (item): item is Article => typeof item === "object" && item !== null,
  );
  const cmsResult = await listArticles({ kind: "STORY", limit: 6 });
  const stories = mergeFeaturedItems(
    rawStories,
    cmsResult.docs,
    fallbackStories,
    3,
  );

  const [mainStory, ...otherStories] = stories;

  return (
    <section className="w-full bg-surface-beige py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={heading}
          description="Hành trình khởi nghiệp, văn hóa tinh hoa bản địa và những con người tâm huyết gìn giữ nghề truyền thống."
          viewAllHref="/vi/cau-chuyen-ocop"
          viewAllLabel="Xem tất cả câu chuyện"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-stretch">
          {mainStory && (
            <article className="lg:col-span-7 bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col group border border-surface-container/60">
              <div className="relative w-full aspect-16/9 lg:aspect-auto lg:flex-1 lg:min-h-[250px] overflow-hidden bg-surface-container">
                <MediaImage
                  media={mainStory.coverImage}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="absolute! inset-0 w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
                <div className="absolute top-3.5 left-3.5 z-10">
                  <Badge variant="terracotta">
                    {tr("Ký sự đặc biệt", locale)}
                  </Badge>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-col shrink-0">
                <div>
                  {typeof mainStory.province === "object" &&
                    mainStory.province && (
                      <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium mb-1.5">
                        <span>{(mainStory.province as Province).name}</span>
                      </div>
                    )}

                  <h3 className="font-serif text-lg sm:text-xl md:text-2xl font-bold text-primary group-hover:text-secondary transition-colors line-clamp-2 leading-snug">
                    <Link href={localizeHref(getDocPath("articles", mainStory), locale)}>
                      {mainStory.title}
                    </Link>
                  </h3>

                  {mainStory.excerpt && (
                    <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-2 line-clamp-2 leading-relaxed">
                      {mainStory.excerpt}
                    </p>
                  )}
                </div>

                <div className="pt-3.5 mt-4 border-t border-surface-container flex items-center justify-between">
                  <span className="font-body-sm text-xs text-outline italic">
                    {tr("Ký sự OCOP", locale)}
                  </span>
                  <ActionArrowLink
                    href={getDocPath("articles", mainStory)}
                    label="Đọc toàn bài"
                    size="sm"
                  />
                </div>
              </div>
            </article>
          )}

          <div className="lg:col-span-5 flex flex-col gap-5">
            {otherStories.slice(0, 2).map((story) => (
              <article
                key={story.id || story.slug}
                className="bg-surface-container-lowest rounded-2xl p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col sm:flex-row gap-4 group border border-surface-container/60 flex-1"
              >
                <Link
                  href={localizeHref(getDocPath("articles", story), locale)}
                  className="relative w-full aspect-16/9 sm:aspect-auto sm:w-[40%] sm:min-h-[140px] shrink-0 rounded-xl overflow-hidden bg-surface-container block"
                >
                  <MediaImage
                    media={story.coverImage}
                    fill
                    sizes="(max-width: 640px) 100vw, 220px"
                    className="absolute! inset-0 w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-base font-bold text-primary group-hover:text-secondary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] line-clamp-2 leading-snug">
                      <Link href={localizeHref(getDocPath("articles", story), locale)}>
                        {story.title}
                      </Link>
                    </h4>
                    {story.excerpt && (
                      <p className="font-body-sm text-xs text-on-surface-variant mt-1.5 line-clamp-3 leading-relaxed">
                        {story.excerpt}
                      </p>
                    )}
                  </div>
                  <div className="pt-3 mt-3 border-t border-surface-container/60 flex items-center justify-between">
                    <span className="text-xs text-outline font-body-sm">
                      {typeof story.province === "object" && story.province
                        ? (story.province as Province).name
                        : tr("Câu chuyện OCOP", locale)}
                    </span>
                    <ActionArrowLink
                      href={getDocPath("articles", story)}
                      label="Xem tiếp"
                      size="sm"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedStoriesSection;
