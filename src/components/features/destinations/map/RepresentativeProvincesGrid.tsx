import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { MediaImage } from "@/components/ui/MediaImage";

interface ProvinceCardData {
  id: string;
  name: string;
  subtitle: string;
  region: string;
  description: string;
  image: string;
  alt: string;
  productsCount: number;
  craftVillagesCount: number;
  slug: string;
}

const REPRESENTATIVE_PROVINCES: ProvinceCardData[] = [
  {
    id: "hanoi",
    name: "Thành phố Hà Nội",
    subtitle: "Thành phố trực thuộc TW • Thăng Long nghìn năm bách nghệ",
    region: "Miền Bắc",
    description: "Giữ nguyên địa giới, là hạt nhân bảo tồn làng nghề truyền thống lớn nhất cả nước với gốm Bát Tràng, lụa Vạn Phúc, khảm trai Chuyên Mỹ.",
    image: "/anh_phong_canh.webp",
    alt: "Nghệ nhân gốm Bát Tràng Hà Nội",
    productsCount: 1350,
    craftVillagesCount: 318,
    slug: "ha-noi",
  },
  {
    id: "thai-nguyen",
    name: "Tỉnh Thái Nguyên",
    subtitle: "Gộp từ: Thái Nguyên + Bắc Kạn",
    region: "Miền Bắc",
    description: "Quy tụ vùng trà đặc sản Tân Cương, La Bằng, Trại Cài kết nối cùng chuỗi dược liệu và miến dong bản địa vùng núi cao Bắc Kạn.",
    image: "/anh_phong_canh.webp",
    alt: "Đồi chè Tân Cương Thái Nguyên",
    productsCount: 245,
    craftVillagesCount: 162,
    slug: "thai-nguyen",
  },
  {
    id: "da-nang",
    name: "Thành phố Đà Nẵng",
    subtitle: "Thành phố trực thuộc TW • Gộp từ: Đà Nẵng + Quảng Nam",
    region: "Miền Trung",
    description: "Hội tụ di sản phố cổ Hội An, làng gốm Thanh Hà, dệt lụa Mã Châu và vùng dược liệu quốc bảo Sâm Ngọc Linh Nam Trà My cùng Quần đảo Hoàng Sa.",
    image: "/anh_phong_canh.webp",
    alt: "Không gian di sản Đà Nẵng",
    productsCount: 312,
    craftVillagesCount: 58,
    slug: "da-nang",
  },
  {
    id: "lam-dong",
    name: "Tỉnh Lâm Đồng",
    subtitle: "Gộp từ: Lâm Đồng + Đắk Nông + Bình Thuận",
    region: "Miền Trung",
    description: "Kết nối cao nguyên hoa – trà Oolong Đà Lạt, cà phê – hồ tiêu Đắk Nông và thủ phủ thanh long, nước mắm truyền thống duyên hải Bình Thuận.",
    image: "/anh_phong_canh.webp",
    alt: "Đồi chè Oolong Bảo Lộc Lâm Đồng",
    productsCount: 380,
    craftVillagesCount: 64,
    slug: "lam-dong",
  },
  {
    id: "vinh-long",
    name: "Tỉnh Vĩnh Long",
    subtitle: "Gộp từ: Vĩnh Long + Bến Tre + Trà Vinh",
    region: "Miền Nam",
    description: "Không gian sinh thái miệt vườn sông Tiền – sông Hậu, thủ phủ cây dừa chế biến sâu đạt chuẩn 5 sao cùng gốm đỏ Vĩnh Long và cốm dẹp Trà Vinh.",
    image: "/anh_phong_canh.webp",
    alt: "Vùng miệt vườn và sản vật dừa Vĩnh Long",
    productsCount: 295,
    craftVillagesCount: 86,
    slug: "vinh-long",
  },
  {
    id: "dak-lak",
    name: "Tỉnh Đắk Lắk",
    subtitle: "Gộp từ: Đắk Lắk + Phú Yên",
    region: "Miền Trung",
    description: "Liên hoàn từ vựa cà phê Buôn Ma Thuột, văn hóa cồng chiêng Tây Nguyên tới vùng thủy sản cá ngừ đại dương và chiếu cói Phú Tân ven biển.",
    image: "/anh_phong_canh.webp",
    alt: "Rẫy cà phê Buôn Ma Thuột Đắk Lắk",
    productsCount: 260,
    craftVillagesCount: 47,
    slug: "dak-lak",
  },
];

export function RepresentativeProvincesGrid() {
  return (
    <section className="w-full py-12 bg-surface-container-low/20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">
              <Tr text="Hồ sơ địa phương điển hình" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-primary mt-1">
              <Tr text="Danh mục Phân bổ Tọa độ theo Tỉnh/Thành Tiêu biểu" />
            </h2>
          </div>
          <div className="text-xs sm:text-sm text-on-surface-variant">
            <Tr text="Hiển thị 6 hồ sơ không gian hoàn thiện cấu trúc dữ liệu di sản & GIS" />
          </div>
        </div>

        {/* 6-Card Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REPRESENTATIVE_PROVINCES.map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-lowest rounded-xl p-5 border border-surface-container/60 shadow-xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="relative h-48 w-full rounded-lg overflow-hidden bg-surface-container">
                  <MediaImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-primary/90 text-white rounded text-xs font-medium backdrop-blur-xs">
                    {item.region}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-secondary font-bold">
                    {item.subtitle}
                  </span>
                  <h3 className="text-lg font-bold text-primary">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs bg-surface-container-low p-3 rounded-lg border border-surface-container/40">
                <div>
                  <span className="font-bold text-primary">{item.productsCount}</span>{" "}
                  <span className="text-on-surface-variant"><Tr text="Sản phẩm OCOP" /></span>
                </div>
                <div className="text-outline-variant">•</div>
                <div>
                  <span className="font-bold text-secondary">{item.craftVillagesCount}</span>{" "}
                  <span className="text-on-surface-variant"><Tr text="Làng nghề số hóa" /></span>
                </div>
                <div className="text-outline-variant">•</div>
                <LocaleLink
                  href={`/vi/san-pham-ocop?province=${encodeURIComponent(item.name.replace("Tỉnh ", "").replace("Thành phố ", ""))}`}
                  className="font-semibold text-primary hover:underline"
                >
                  <Tr text="Khám phá" />
                </LocaleLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RepresentativeProvincesGrid;
