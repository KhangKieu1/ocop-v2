import type { LandingPageKey } from '../lib/paths';

export interface LandingPageSeedItem {
  key: LandingPageKey;
  heading: string;
  intro: string;
}

export const LANDING_PAGES_SEED: LandingPageSeedItem[] = [
  {
    key: 'news-landing',
    heading: 'Tin tức & Sự kiện OCOP Việt Nam',
    intro:
      'Cập nhật dòng chảy thời sự, chính sách điều hành, hoạt động xúc tiến thương mại và chuyển động OCOP trên khắp 34 tỉnh, thành phố.',
  },
  {
    key: 'news-policy',
    heading: 'Chính sách & Cơ chế OCOP',
    intro:
      'Hệ thống văn bản quy phạm pháp luật, quyết định, thông tư hướng dẫn và phân tích chuyên sâu về Chương trình Mỗi xã một sản phẩm.',
  },
  {
    key: 'news-trade',
    heading: 'Xúc tiến thương mại & Kết nối cung cầu',
    intro:
      'Lịch sự kiện hội chợ, diễn đàn kết nối giao thương và hoạt động quảng bá sản phẩm OCOP trong nước và quốc tế.',
  },
  {
    key: 'news-local',
    heading: 'Chuyển động OCOP Địa phương',
    intro:
      'Ghi nhận sáng kiến, mô hình hay và kết quả đánh giá, phân hạng sản phẩm OCOP từ các địa phương trên toàn quốc.',
  },
  {
    key: 'integration-overview',
    heading: 'OCOP Hội nhập Quốc tế',
    intro:
      'Chiến lược nâng tầm sản vật bản địa Việt Nam vươn ra thị trường toàn cầu qua tiêu chuẩn chất lượng và chuyển đổi số.',
  },
  {
    key: 'integration-export',
    heading: 'Xuất khẩu & Thị trường Quốc tế',
    intro:
      'Thông tin thị trường EU, Hoa Kỳ, Nhật Bản, Trung Quốc, Halal và kinh nghiệm đưa sản phẩm OCOP chinh phục chuỗi cung ứng quốc tế.',
  },
  {
    key: 'integration-standards',
    heading: 'Tiêu chuẩn & Chứng nhận Chất lượng',
    intro:
      'Cẩm nang đáp ứng tiêu chuẩn ISO, HACCP, GlobalG.A.P., Organic, chỉ dẫn địa lý và truy xuất nguồn gốc cho chủ thể OCOP.',
  },
  {
    key: 'integration-digital',
    heading: 'Chuyển đổi số OCOP',
    intro:
      'Ứng dụng thương mại điện tử, số hóa vùng nguyên liệu và truyền thông số giúp chủ thể OCOP bứt phá doanh thu.',
  },
  {
    key: 'products-landing',
    heading: 'Không gian Sản phẩm OCOP Việt Nam',
    intro:
      'Danh mục sản phẩm OCOP đạt chuẩn từ 3 đến 5 sao, kết tinh tri thức bản địa và giá trị văn hóa của từng vùng miền.',
  },
  {
    key: 'products-agri',
    heading: 'Nông sản & Thực phẩm Đặc sản',
    intro:
      'Tinh hoa nông sản, trà, cà phê, lương thực và thực phẩm chế biến đạt chứng nhận OCOP từ các vùng nguyên liệu trứ danh.',
  },
  {
    key: 'products-herbal',
    heading: 'Dược liệu & Sản phẩm Chăm sóc Sức khỏe',
    intro:
      'Kho tàng dược liệu quý hiếm và các sản phẩm bảo vệ sức khỏe được phát triển từ bài thuốc cổ truyền kết hợp công nghệ hiện đại.',
  },
  {
    key: 'products-craft',
    heading: 'Thủ công Mỹ nghệ & Gia dụng Di sản',
    intro:
      'Tác phẩm gốm sứ, lụa tơ tằm, mây tre đan, sơn mài và kim hoàn mang đậm dấu ấn bàn tay nghệ nhân Việt.',
  },
  {
    key: 'products-stars',
    heading: 'Sản phẩm OCOP theo Hạng sao (3 – 5 Sao)',
    intro:
      'Tra cứu và khám phá các sản phẩm OCOP 5 sao cấp Quốc gia, 4 sao và 3 sao tiêu biểu trên cả nước.',
  },
  {
    key: 'producers-landing',
    heading: 'Danh bạ Chủ thể OCOP Việt Nam',
    intro:
      'Kết nối trực tiếp với mạng lưới Hợp tác xã, Doanh nghiệp và Cơ sở sản xuất đứng sau các sản phẩm OCOP danh tiếng.',
  },
  {
    key: 'stories-landing',
    heading: 'Câu chuyện OCOP & Ký sự Di sản',
    intro:
      'Những trang viết chuyên sâu về văn hóa bản địa, chân dung nghệ nhân và hành trình đánh thức tiềm năng vùng đất.',
  },
  {
    key: 'stories-culture',
    heading: 'Văn hóa & Tinh hoa Bản địa',
    intro:
      'Khám phá chiều sâu lịch sử, phong tục tập quán và tri thức dân gian nuôi dưỡng nên hồn cốt của từng sản vật OCOP.',
  },
  {
    key: 'stories-multimedia',
    heading: 'Phóng sự Đa phương tiện',
    intro:
      'Trải nghiệm trực quan qua các thước phim tài liệu, phóng sự truyền hình và câu chuyện hình ảnh từ vùng nguyên liệu.',
  },
  {
    key: 'stories-journey',
    heading: 'Hành trình Chủ thể OCOP',
    intro:
      'Câu chuyện khởi nghiệp từ đất mẹ, vượt qua thử thách để chuẩn hóa quy trình và xây dựng thương hiệu nông sản bền vững.',
  },
  {
    key: 'destinations-landing',
    heading: 'Điểm đến, Làng nghề & Du lịch Nông thôn OCOP',
    intro:
      'Hành trình khám phá các vùng đất di sản, làng nghề trăm tuổi và các tuyến du lịch sinh thái gắn với sản phẩm OCOP.',
  },
  {
    key: 'destinations-eco',
    heading: 'Du lịch Sinh thái & Trải nghiệm OCOP',
    intro:
      'Những cung đường du lịch xanh đưa du khách hòa mình vào đồi chè, vườn cây ăn trái, rừng dược liệu và biển đảo.',
  },
  {
    key: 'destinations-craft',
    heading: 'Làng nghề Truyền thống Việt Nam',
    intro:
      'Hồ sơ các làng nghề cổ truyền nơi gìn giữ kỹ nghệ thủ công tinh xảo qua nhiều thế hệ nghệ nhân.',
  },
  {
    key: 'submission-page',
    heading: 'Gửi Bài viết & Hồ sơ Sản phẩm OCOP',
    intro:
      'Cổng tiếp nhận tin bài cộng tác, hồ sơ giới thiệu sản phẩm/chủ thể OCOP và ý kiến đóng góp gửi tới Ban Biên tập.',
  },
];
