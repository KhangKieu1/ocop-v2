import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { CardCarousel } from "@/components/ui/CardCarousel";
import { listDestinations } from "@/lib/data/destinations";
import { mergeFeaturedItems } from "@/lib/merge-featured";
import type { FeaturedDestinationsBlock, Destination } from "@/payload-types";

export interface FeaturedDestinationsSectionProps {
  block: FeaturedDestinationsBlock;
}

const fallbackDestinations: Destination[] = [
  {
    id: "dest-6",
    title: "Tuyến du lịch nông nghiệp sinh thái Trà Tân Cương — Hồ Núi Cốc",
    slug: "tuyen-du-lich-sinh-thai-tra-tan-cuong-ho-nui-coc",
    kind: "ECO_TOUR",
    coverImage: "/anh_phong_canh.webp",
    excerpt:
      "Hành trình đưa du khách về thủ phủ chè Đệ nhất danh trà, trực tiếp trải nghiệm hái búp chè tươi, sao chè thủ công và thưởng trà trong không gian hồ Núi Cốc thơ mộng.",
    province: {
      id: "p-tn",
      name: "Thái Nguyên",
      slug: "thai-nguyen",
      code: "TN",
      region: "BAC",
    },
  },
  {
    id: "dest-1",
    title: "Làng gốm Bát Tràng — Ngàn năm giữ hồn đất Việt",
    slug: "lang-gom-bat-trang",
    kind: "CRAFT_VILLAGE",
    coverImage: "/anh_phong_canh.webp",
    excerpt:
      "Cái nôi gốm sứ cổ truyền của vùng châu thổ sông Hồng với hàng trăm lò gốm nghệ thuật và các tác phẩm gốm OCOP 5 sao trứ danh.",
    province: {
      id: "p-hn",
      name: "Hà Nội",
      slug: "ha-noi",
      code: "HN",
      region: "BAC",
    },
  },
  {
    id: "dest-7",
    title: "Hành trình miệt vườn sông nước Chợ Lách — Cù lao dừa Bến Tre",
    slug: "hanh-trinh-miet-vuon-song-nuoc-cho-lach-ben-tre",
    kind: "ECO_TOUR",
    coverImage: "/anh_phong_canh.webp",
    excerpt:
      "Trải nghiệm chèo xuồng len lỏi rạch dừa nước, thưởng thức trái cây chín cây tại vườn và khám phá quy trình làm kẹo dừa, tinh dầu dừa OCOP Bến Tre.",
    province: {
      id: "p-bt",
      name: "Bến Tre",
      slug: "ben-tre",
      code: "BT",
      region: "NAM",
    },
  },
];

export async function FeaturedDestinationsSection({
  block,
}: FeaturedDestinationsSectionProps) {
  const heading = block.heading || "Điểm đến & Trải nghiệm sinh thái OCOP";
  const rawDestinations = (block.pinned || []).filter(
    (item): item is Destination => typeof item === "object" && item !== null,
  );
  const cmsResult = await listDestinations({ limit: 6 });
  const destinations = mergeFeaturedItems(
    rawDestinations,
    cmsResult.docs,
    fallbackDestinations,
    6,
  );

  return (
    <section className="w-full bg-[#e8efea] py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={heading}
          description="Kết nối các làng nghề cổ truyền, tuyến du lịch sinh thái nông nghiệp và điểm đến trải nghiệm văn hóa bản địa."
          viewAllHref="/vi/diem-den-du-lich"
          viewAllLabel="Xem tất cả điểm đến"
        />

        <CardCarousel itemCount={destinations.length} className="mt-6">
          {destinations.map((dest) => (
            <DestinationCard key={dest.id || dest.slug} destination={dest} />
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}

export default FeaturedDestinationsSection;
