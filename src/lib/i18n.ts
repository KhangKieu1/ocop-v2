export type AppLocale = "vi" | "en";

export function normalizeLocale(val?: string | null): AppLocale {
  return val === "en" ? "en" : "vi";
}

export function localizeHref(href: string, locale: AppLocale): string {
  if (!href || locale !== "en") return href;
  if (href === "/vi" || href === "/vi/") return "/en";
  if (href.startsWith("/vi?") || href.startsWith("/vi#")) {
    return `/en${href.slice(3)}`;
  }
  if (href.startsWith("/vi/")) {
    return `/en/${href.slice(4)}`;
  }
  return href;
}

const VI_TO_EN_MAP: Record<string, string> = {
  // Common navigation & chrome
  "Trang chủ": "Home",
  "Chuyên mục": "Sections",
  "Bộ lọc": "Filters",
  "Tất cả": "All",
  "Xóa bộ lọc": "Clear filters",
  "Xem tất cả": "View all",
  "Không có kết quả phù hợp": "No matching results",
  "Không tìm thấy dữ liệu phù hợp": "No matching data found",
  "Vui lòng thử lại với các tiêu chí tìm kiếm hoặc bộ lọc khác.":
    "Please try again with different search criteria or filters.",
  "Tìm kiếm": "Search",
  "Đang tìm kiếm...": "Searching...",
  "Tìm kiếm tư liệu OCOP": "Search OCOP archives",
  "Trang trước": "Previous page",
  "Trang sau": "Next page",
  "Phân trang": "Pagination",
  "Ấn phẩm điện tử OCOP Việt Nam": "Vietnam OCOP Digital Portal",
  "CHUYÊN MỤC CHÍNH THỨC": "OFFICIAL SECTION",
  "Di sản & Giá trị Nông sản Việt": "Vietnamese Agricultural Heritage & Value",
  "Bạn đang xem bản nháp (Draft Mode)": "You are viewing Draft Mode preview",
  "Thoát bản nháp": "Exit Draft Mode",
  "Thông báo chế độ xem trước bản nháp": "Draft mode preview banner",

  // Header & Top Nav
  "Tin tức & Sự kiện": "News & Events",
  "Chính sách & Cơ chế": "Policies & Mechanisms",
  "Chính sách và cơ chế OCOP": "OCOP Policies & Mechanisms",
  "Xúc tiến thương mại": "Trade Promotion",
  "OCOP địa phương": "Local OCOP",
  "OCOP Hội nhập": "OCOP Integration",
  "Sản phẩm OCOP": "OCOP Products",
  "Câu chuyện OCOP": "OCOP Stories",
  "Điểm đến du lịch": "Travel Destinations",
  "Gửi bài & Hồ sơ OCOP": "Submit Article & Dossier",
  "Tra cứu & Tìm kiếm": "Search & Lookup",

  // Footer & Newsletter
  "Thông tin liên hệ": "Contact Information",
  "Đăng ký nhận bản tin OCOP tuần": "Subscribe to Weekly OCOP Newsletter",
  "Nhập email nhận bản tin OCOP...": "Enter your email for OCOP updates...",
  "Đăng ký": "Subscribe",
  "Đang gửi...": "Sending...",
  "Đăng ký nhận bản tin thành công!": "Successfully subscribed to the newsletter!",
  "Đăng ký thất bại. Vui lòng thử lại.": "Subscription failed. Please try again.",
  "Đã có lỗi xảy ra. Vui lòng thử lại.": "An error occurred. Please try again.",
  "Về trang chủ OCOP Việt Nam": "Vietnam OCOP Portal Home",
  "Gửi bài viết": "Submit Article",
  "Chính sách bảo mật": "Privacy Policy",
  "Điều khoản sử dụng": "Terms of Use",
  "Bản đồ trang (Sitemap)": "Sitemap",
  "Tài liệu hướng dẫn": "User Guide",
  "Kết nối cộng đồng": "Community & Social",
  "Cổng thông tin điện tử OCOP Việt Nam": "Vietnam OCOP Digital Portal",
  "Chuyên trang thông tin điện tử OCOP Việt Nam - Nơi tập trung, chia sẻ và lan tỏa câu chuyện, sản phẩm, và giá trị OCOP đến cộng đồng.":
    "Vietnam OCOP Digital Portal — Central hub sharing and promoting OCOP stories, certified products, and local cultural values.",
  "Ban Biên Tập OCOP Việt Nam": "Vietnam OCOP Editorial Board",
  "Thứ 2 - Thứ 6: 8:00 - 17:00 (GMT+7)": "Mon - Fri: 8:00 AM - 5:00 PM (GMT+7)",
  "© 2026 OCOP Việt Nam. Mọi quyền được bảo lưu.":
    "© 2026 Vietnam OCOP Portal. All rights reserved.",
  "Số 46 Tăng Bạt Hổ, phường Phạm Đình Hổ, quận Hai Bà Trưng, Hà Nội":
    "46 Tang Bat Ho St., Hai Ba Trung Dist., Hanoi, Vietnam",
  "Số 46 Tăng Bạt Hổ, phường Hai Bà Trưng, Hà Nội":
    "46 Tang Bat Ho St., Hai Ba Trung Dist., Hanoi, Vietnam",
  "Cổng thông tin chuyên biệt về Chương trình Mỗi xã một sản phẩm (OCOP) Việt Nam":
    "Official digital portal dedicated to Vietnam's One Commune One Product (OCOP) Program",
  "Tòa soạn & Liên hệ": "Editorial Office & Contact",
  "Bản đồ trang": "Sitemap",

  // Homepage Sections & Defaults
  "CỔNG THÔNG TIN ĐIỆN TỬ OCOP VIỆT NAM": "VIETNAM OCOP DIGITAL PORTAL",
  "Tôn vinh tinh hoa làng nghề, nâng tầm nông sản Việt":
    "Honoring Craft Village Heritage, Elevating Vietnamese Agricultural Products",
  "Hành trình kết nối hơn 10.000 sản phẩm OCOP đạt chuẩn từ 34 tỉnh, thành phố, vươn tầm thị trường quốc tế.":
    "Connecting over 10,000 certified OCOP products from Vietnam's 34 provinces and cities to international markets.",
  "Khám phá sản phẩm OCOP": "Explore OCOP Products",
  "Cửa ngõ tư liệu số": "Digital Archive Gateway",
  "Khám phá hệ sinh thái OCOP Việt Nam": "Explore the Vietnam OCOP Ecosystem",
  "Tiếp cận nhanh dữ liệu sản phẩm chuẩn sao, chính sách hỗ trợ chủ thể, chỉ dẫn địa lý và mạng lưới du lịch cộng đồng.":
    "Quick access to star-rated products, producer support policies, geographical indications, and community tourism.",
  "Dữ liệu xác thực cấp Quốc gia": "National Verified Data",
  "Tra cứu nhanh theo dòng sản phẩm đặc trưng, câu chuyện chủ thể và văn hóa bản địa.":
    "Quickly explore regional specialties, producer journeys, and local cultural heritage.",
  "Ba trụ cột chiến lược thúc đẩy chuỗi giá trị OCOP tham gia sâu rộng vào mạng lưới thương mại toàn cầu.":
    "Three strategic pillars integrating OCOP value chains into global trade networks.",
  "Tìm hiểu chuyên trang Hội nhập": "Explore Integration Hub",
  "Hỗ trợ mở rộng thị phần sang EU, Hoa Kỳ, Nhật Bản và các đối tác thương mại tự do thế hệ mới.":
    "Expanding market share in the EU, US, Japan, and next-generation FTA partners.",
  "Định vị thương hiệu nông sản qua hệ thống chứng nhận ISO, HACCP, GlobalGAP, FDA và Organic.":
    "Positioning agricultural brands via ISO, HACCP, GlobalGAP, FDA, and Organic certifications.",
  "Thương mại điện tử đa kênh, số hóa hồ sơ đánh giá và ứng dụng công nghệ truy xuất nguồn gốc.":
    "Multi-channel e-commerce, digital dossier workflows, and origin traceability tech.",
  "Sản phẩm 5 sao": "5-Star Products",
  "Sản phẩm cấp quốc gia": "National-level certified products",
  "Xuất khẩu & Tiêu chuẩn quốc tế": "Exports & International Standards",
  "Làng nghề & Du lịch trải nghiệm": "Craft Villages & Experiential Tourism",
  "Văn bản quy phạm mới nhất": "Latest regulatory documents",
  "Sản phẩm OCOP 3 sao trở lên": "3-Star+ OCOP Products",
  "trên toàn quốc": "nationwide",
  "Chủ thể OCOP": "OCOP Producers",
  "HTX, doanh nghiệp, cơ sở": "Cooperatives, SMEs & workshops",
  "Tỉnh, thành phố": "Provinces & Cities",
  "tham gia chương trình": "participating in the program",
  "Minh bạch nguồn gốc": "Origin Transparency",
  "được thẩm định chặt chẽ": "strictly verified",
  "CHUYÊN MỤC 01": "SECTION 01",
  "Tin tức & Sự kiện tiêu điểm": "Featured News & Events",
  "Cập nhật các quyết định điều hành mới nhất, diễn đàn kết nối cung cầu và hoạt động OCOP các tỉnh thành.":
    "Latest policy directives, trade connection forums, and local OCOP updates across provinces.",
  "Xem tất cả tin tức": "View all news",
  "CHUYÊN MỤC 02": "SECTION 02",
  "Sản phẩm OCOP tiêu biểu": "Featured OCOP Products",
  "Tuyển chọn những đặc sản đạt chuẩn 3 đến 5 sao mang đậm dấu ấn bản địa và chứng nhận chất lượng quốc gia.":
    "Selected 3-to-5-star regional specialties with strong local identity and national quality certification.",
  "Xem tất cả sản phẩm": "View all products",
  "CHUYÊN MỤC 03": "SECTION 03",
  "Câu chuyện OCOP nổi bật": "Featured OCOP Stories",
  "Ký sự điền dã, chân dung nghệ nhân làng nghề và hành trình chuẩn hóa nông sản Việt.":
    "Field reports, artisan portraits, and the journey of standardizing Vietnamese agricultural heritage.",
  "Xem tất cả câu chuyện": "View all stories",
  "Ký sự đặc biệt": "Special Feature",
  "Đọc toàn bài": "Read full story",
  "Xem tiếp": "Read more",
  "CHUYÊN MỤC 04": "SECTION 04",
  "Điểm đến & Trải nghiệm sinh thái OCOP": "OCOP Destinations & Eco-Tourism",
  "Bản đồ du lịch nông thôn, làng nghề truyền thống và không gian trải nghiệm di sản văn hóa Việt.":
    "Rural tourism routes, traditional craft villages, and authentic cultural heritage experiences.",
  "Xem tất cả điểm đến": "View all destinations",
  "OCOP HỘI NHẬP": "OCOP INTEGRATION",
  "Nâng tầm vị thế nông sản Việt trên trường quốc tế":
    "Elevating Vietnamese Agricultural Products in Global Markets",
  "Hỗ trợ chủ thể tiếp cận tiêu chuẩn toàn cầu, mở rộng thị trường xuất khẩu và ứng dụng chuyển đổi số.":
    "Empowering producers to meet global standards, expand export markets, and adopt digital transformation.",
  "Xuất khẩu & Thị trường quốc tế": "Exports & International Markets",
  "Mở rộng thị phần sang EU, Mỹ, Nhật Bản và các thị trường trọng điểm.":
    "Expanding market access to the EU, US, Japan, and key global destinations.",
  "Tiêu chuẩn & Chứng nhận quốc tế": "International Standards & Certifications",
  "Định vị thương hiệu thông qua các chứng chỉ HACCP, ISO, GlobalGAP, Organic.":
    "Building brand trust with HACCP, ISO, GlobalGAP, and Organic certifications.",
  "Chuyển đổi số OCOP": "OCOP Digital Transformation",
  "Thương mại điện tử, truy xuất nguồn gốc Blockchain và xúc tiến số.":
    "E-commerce adoption, Blockchain traceability, and digital trade promotion.",
  "Khám phá trụ cột": "Explore pillar",
  "LAN TỎA GIÁ TRỊ OCOP QUỐC GIA": "AMPLIFYING NATIONAL OCOP VALUE",
  "Bạn là Chủ thể sản xuất OCOP?": "Are You an OCOP Producer?",
  "Đăng ký gửi hồ sơ, giới thiệu sản phẩm và tiếp cận các chương trình xúc tiến thương mại quốc gia ngay hôm nay.":
    "Submit your dossier, showcase certified products, and connect with national trade promotion programs today.",

  // Cards & Reader
  "Tiêu điểm": "Spotlight",
  "Tiêu điểm chuyên mục": "Section Spotlight",
  "Câu chuyện": "Story",
  "Hội nhập": "Integration",
  "Tin tức": "News",
  "Sự kiện": "Event",
  "Sản phẩm": "Product",
  "Điểm đến": "Destination",
  "Văn bản pháp lý": "Legal Document",
  "Điểm nổi bật OCOP": "OCOP Highlight",
  "Khám phá hành trình văn hóa và giá trị đặc sản OCOP Việt Nam.":
    "Explore the cultural journey and heritage values of Vietnamese OCOP specialties.",
  "Đọc toàn văn": "Read full article",
  "Đọc bài tiêu điểm": "Read spotlight",
  "Chi tiết": "Details",
  "Đọc câu chuyện": "Read story",
  "Chủ thể OCOP tiêu biểu": "Featured OCOP Producer",
  "Chi tiết sản phẩm": "Product details",
  "Điểm đến Việt Nam": "Vietnam Destination",
  "Khám phá điểm đến": "Explore destination",
  "Trải nghiệm": "Experience",
  "Việt Nam": "Vietnam",
  "Nông sản": "Agri & Food",
  "Thực phẩm": "Food",
  "Đồ uống": "Beverages",
  "Dược liệu": "Herbal & Health",
  "Thủ công mỹ nghệ": "Handicrafts",
  "Du lịch nông thôn": "Rural Tourism",
  "Khác": "Other",
  "Làng nghề": "Craft Village",
  "Sinh thái": "Eco-Tourism",
  "Văn hóa": "Cultural Heritage",
  "Trang trại OCOP": "OCOP Farm",
  "Sự kiện xúc tiến": "Trade Event",
  "Chi tiết & Lịch trình": "Details & Schedule",
  "Đổi về Khung chuẩn": "Standard Layout",
  "Chế độ eMagazine (Full-bleed)": "eMagazine Mode (Full-bleed)",
  "Mục lục chuyên đề": "Table of Contents",
  "Công cụ đọc bài": "Reader tools",
  "Cỡ chữ đọc bài": "Font size",
  "Chữ vừa": "Compact",
  "Chữ mặc định": "Default",
  "Chữ lớn": "Large",
  "Sao chép liên kết bài viết": "Copy article link",
  "Đã chép": "Copied",
  "Chia sẻ": "Share",
  "In hoặc Lưu PDF": "Print / Save PDF",
  "In PDF": "Print PDF",

  // SubNavs
  "Tất cả tin & Sự kiện": "All News & Events",
  "Phân mục Tin tức & Sự kiện": "News & Events Sub-navigation",
  "Tất cả sản phẩm": "All Products",
  "Nông sản & Thực phẩm": "Agriculture & Food",
  "Dược liệu & Sức khỏe": "Herbal & Wellness",
  "Sản phẩm theo sao": "Products by Star Rating",
  "Phân loại Sản phẩm OCOP": "OCOP Product Categories",
  "Tất cả câu chuyện": "All Stories",
  "Văn hóa & Tinh hoa bản địa": "Culture & Local Heritage",
  "Phóng sự đa phương tiện": "Multimedia Reports",
  "Hành trình chủ thể": "Producer Journeys",
  "Hành trình chủ thể OCOP": "Producer Journeys",
  "Chuyên mục Câu chuyện OCOP": "OCOP Stories Sub-navigation",
  "Tổng quan & Trụ cột": "Overview & Pillars",
  "Xuất khẩu & Thị trường": "Exports & Markets",
  "Tiêu chuẩn & Chứng nhận": "Standards & Certifications",
  "Chuyên mục OCOP Hội nhập": "OCOP Integration Sub-navigation",
  "Tất cả điểm đến": "All Destinations",
  "Du lịch sinh thái & Trải nghiệm": "Eco & Experiential Tourism",
  "Du lịch sinh thái & Trải nghiệm OCOP": "OCOP Eco & Experiential Tourism",
  "Làng nghề truyền thống": "Traditional Craft Villages",
  "Bản đồ GIS OCOP": "OCOP GIS Map",
  "Phân mục Điểm đến du lịch OCOP": "OCOP Destinations Sub-navigation",

  // News, Policies & Events
  "TRUNG TÂM TRUYỀN THÔNG & THỜI SỰ OCOP": "OCOP MEDIA & NEWS CENTER",
  "Tin tức & Sự kiện OCOP Việt Nam": "Vietnam OCOP News & Events",
  "Cổng cập nhật chính sách, phong trào OCOP các địa phương, và các chương trình xúc tiến thương mại nông sản.":
    "Portal for policy updates, local OCOP movements, and agricultural trade promotion programs.",
  "TIN MỚI CẬP NHẬT": "LATEST UPDATES",
  "Nhịp đập OCOP các địa phương": "Local OCOP Pulse",
  "Thông tin các hoạt động đánh giá, phân hạng và xây dựng chuỗi giá trị nông sản.":
    "Updates on evaluation, star classification, and agricultural value-chain development.",
  "Xem thêm tin địa phương": "More local news",
  "XÚC TIẾN THƯƠNG MẠI": "TRADE PROMOTION",
  "Sự kiện & Hội chợ sắp diễn ra": "Upcoming Fairs & Events",
  "Lịch trình các phiên chợ OCOP, tuần lễ nông sản và hội nghị kết nối giao thương.":
    "Schedule of OCOP trade fairs, specialty weeks, and supply-demand matchmaking forums.",
  "Xem tất cả sự kiện": "View all events",
  "HỆ THỐNG VĂN BẢN": "REGULATORY ARCHIVE",
  "Tra cứu Chính sách & Cơ chế hỗ trợ OCOP": "OCOP Policy & Support Mechanisms",
  "Nghị định, thông tư và quyết định ban hành bộ tiêu chí đánh giá OCOP toàn quốc.":
    "Decrees, circulars, and decisions governing the national OCOP evaluation criteria.",
  "Mở kho văn bản": "Open Policy Archive",
  "KHO LƯU TRỮ VĂN BẢN QUỐC GIA": "NATIONAL LEGAL REPOSITORY",
  "Chính sách & Cơ chế OCOP": "OCOP Policies & Mechanisms",
  "Hệ thống văn bản quy phạm pháp luật, nghị định, thông tư và cơ chế hỗ trợ phát triển chuỗi giá trị sản phẩm OCOP toàn quốc.":
    "Legal framework, decrees, circulars, and support policies for national OCOP value chains.",
  "Cấp văn bản": "Document Type",
  "Cơ quan ban hành": "Issuing Authority",
  "Năm ban hành": "Year Issued",
  "Nghị định": "Decree",
  "Thông tư": "Circular",
  "Quyết định": "Decision",
  "Chỉ thị": "Directive",
  "Văn bản hướng dẫn": "Guideline",
  "Chính phủ / Thủ tướng": "Government / Prime Minister",
  "Bộ Nông nghiệp và PTNT": "Ministry of Agriculture & Rural Dev.",
  "Bộ Công Thương": "Ministry of Industry & Trade",
  "Bộ Văn hóa, Thể thao và Du lịch": "Ministry of Culture, Sports & Tourism",
  "Không tìm thấy văn bản phù hợp": "No matching legal documents found",
  "Vui lòng thử tìm kiếm với từ khóa hoặc cấp văn bản khác.":
    "Please try another keyword or document classification.",
  "Xem tất cả văn bản": "View all documents",
  "Xem nhanh": "Quick Preview",
  "Tải PDF": "Download PDF",
  "Xem chi tiết": "View details",
  "Đóng cửa sổ xem trước": "Close preview",
  "CƠ QUAN BAN HÀNH": "ISSUING AUTHORITY",
  "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM": "SOCIALIST REPUBLIC OF VIETNAM",
  "Độc lập - Tự do - Hạnh phúc": "Independence - Freedom - Happiness",
  "KẾT NỐI GIAO THƯƠNG QUỐC GIA": "NATIONAL TRADE MATCHMAKING",
  "Xúc tiến Thương mại OCOP": "OCOP Trade Promotion",
  "Lịch trình các hội chợ triển lãm, diễn đàn kết nối cung cầu và chương trình xúc tiến bán hàng OCOP trên toàn quốc và quốc tế.":
    "Schedule of exhibitions, supply-demand forums, and domestic/international OCOP trade promotion events.",
  "Sắp diễn ra": "Upcoming",
  "Đang diễn ra": "Ongoing",
  "Đã kết thúc": "Ended",
  "Không có sự kiện nào": "No events found",
  "Hiện không có sự kiện nào trong danh mục đã chọn. Vui lòng quay lại xem toàn bộ sự kiện.":
    "There are currently no events under the selected status. View all events instead.",
  "TIN TỨC & SỰ KIỆN ĐỊA PHƯƠNG": "LOCAL NEWS & HIGHLIGHTS",
  "Cập nhật hoạt động phát triển sản phẩm, công nhận sao OCOP và câu chuyện chuyển mình từ các tỉnh, thành phố.":
    "Updates on local product development, OCOP star awards, and provincial success stories.",
  "Vùng miền": "Region",
  "Tỉnh / Thành phố": "Province / City",
  "Miền Bắc": "Northern Region",
  "Miền Trung": "Central Region",
  "Miền Nam": "Southern Region",
  "Tây Nguyên": "Central Highlands",
  "Đồng bằng sông Cửu Long": "Mekong Delta",
  "Không tìm thấy bài viết địa phương phù hợp": "No matching local articles found",
  "Vui lòng thử chọn tỉnh, thành phố hoặc vùng miền khác.":
    "Please try selecting another province, city, or region.",
  "Xem tất cả tin địa phương": "View all local news",

  // Products
  "HỆ SINH THÁI SẢN PHẨM OCOP VIỆT NAM": "VIETNAM OCOP PRODUCT ECOSYSTEM",
  "Sản phẩm OCOP Việt Nam": "Vietnam OCOP Products",
  "Hệ sinh thái sản phẩm OCOP đạt chuẩn 3 đến 5 sao.":
    "Ecosystem of 3-to-5-star nationally certified OCOP products.",
  "Hạng sao": "Star Rating",
  "Ngành hàng": "Category",
  "Ngành hàng khác": "Other Categories",
  "5 Sao (Cấp Quốc gia)": "5 Stars (National Level)",
  "4 Sao (Cấp Tỉnh)": "4 Stars (Provincial Level)",
  "3 Sao (Cấp Huyện)": "3 Stars (District Level)",
  "Không tìm thấy sản phẩm phù hợp": "No matching products found",
  "Vui lòng thử thay đổi hạng sao, ngành hàng hoặc chọn tỉnh thành khác.":
    "Please try changing the star rating, category, or province filter.",
  "TIÊU CHUẨN ĐÁNH GIÁ VÀ XẾP HẠNG QUỐC GIA": "NATIONAL EVALUATION & RATING STANDARDS",
  "Phân hạng Sản phẩm OCOP theo sao": "OCOP Products by Star Rating",
  "Hệ thống đánh giá và phân hạng sản phẩm OCOP từ 3 đến 5 sao theo Quyết định của Thủ tướng Chính phủ, tôn vinh chất lượng và bản sắc văn hóa địa phương.":
    "National 3-to-5-star OCOP classification system honoring product quality, food safety, and local cultural identity.",
  "Tất cả hạng sao": "All Star Ratings",
  "5 Sao Quốc gia": "5-Star National",
  "4 Sao Cấp tỉnh": "4-Star Provincial",
  "3 Sao Cấp huyện": "3-Star District",
  "Thủ tướng công nhận": "PM Certified",
  "Tiềm năng 5 sao": "5-Star Potential",
  "Đặc trưng bản địa": "Local Specialty",

  // Stories & Multimedia
  "HỒN SẢN PHẨM & TINH HOA VĂN HÓA BẢN ĐỊA": "PRODUCT SOUL & LOCAL CULTURAL HERITAGE",
  "Ký sự Điền dã": "Field Report",
  "TIÊU ĐIỂM HỒN NÔNG SẢN": "HERITAGE SPOTLIGHT",
  "RẠP CHIẾU DI SẢN SỐ & ĐIỀN DÃ ĐA PHƯƠNG TIỆN": "DIGITAL HERITAGE CINEMA & MULTIMEDIA",
  "PHIM TÀI LIỆU TIÊU ĐIỂM": "FEATURED DOCUMENTARY",
  "Không tìm thấy câu chuyện phù hợp": "No matching stories found",

  // Integration & Standards Matrix
  "HỘI NHẬP KINH TẾ QUỐC TẾ & CHUỖI GIÁ TRỊ TOÀN CẦU":
    "INTERNATIONAL INTEGRATION & GLOBAL VALUE CHAINS",
  "OCOP Hội nhập kinh tế quốc tế": "OCOP Global Economic Integration",
  "Nâng tầm vị thế nông sản và tinh hoa bản địa trên thị trường toàn cầu.":
    "Elevating Vietnamese agricultural specialties and local crafts in global markets.",
  "Tận dụng các hiệp định thương mại tự do (EVFTA, CPTPP, RCEP) để đưa sản phẩm OCOP ra biển lớn.":
    "Leveraging FTAs (EVFTA, CPTPP, RCEP) to bring OCOP products into international retail channels.",
  "Đáp ứng rào cản kỹ thuật khắt khe: GlobalGAP, Organic, FDA, Halal, ISO 22000 và bảo hộ quyền SHTT.":
    "Meeting strict technical standards: GlobalGAP, Organic, FDA, Halal, ISO 22000, and IP protection.",
  "Số hóa chuỗi cung ứng, minh bạch dữ liệu nhật ký canh tác số và thương mại điện tử xuyên biên giới.":
    "Digitizing supply chains, transparent farming logs, and cross-border e-commerce.",
  "Khám phá thị trường": "Explore markets",
  "Tìm hiểu tiêu chuẩn": "Explore standards",
  "Xem giải pháp số": "Digital solutions",
  "Trụ cột hội nhập": "Integration Pillar",
  "Thị trường mục tiêu": "Target Market",
  "Địa phương": "Province",
  "Châu Âu (EU)": "European Union (EU)",
  "Hoa Kỳ": "United States",
  "Nhật Bản": "Japan",
  "Trung Quốc": "China",
  "Thị trường Halal": "Halal Markets",
  "Chưa có bài viết phù hợp": "No matching articles found",
  "Vui lòng thử chọn trụ cột hoặc địa phương khác.":
    "Please try selecting another pillar or province.",
  "Tìm theo tên tiêu chuẩn, ngành hàng (ví dụ: Trà, Cà phê, Gạo, Dược liệu)...":
    "Search by standard name or product category (e.g., Tea, Coffee, Rice, Herbs)...",
  "Thị trường:": "Markets:",
  "Truy xuất:": "Traceability:",
  "Nhóm nông sản OCOP áp dụng:": "Applicable OCOP categories:",
  "Tự đánh giá mức độ đáp ứng yêu cầu kỹ thuật:": "Technical readiness self-checklist:",
  "Giá trị cho chủ thể OCOP:": "Value for OCOP producers:",
  "Cao": "High",
  "Rất cao": "Very High",
  "Nghiêm ngặt": "Strict",
  "Tất cả thị trường": "All Markets",
  "Ma Trận Tiêu Chuẩn Quốc Tế": "International Standards Matrix",
  "Đối chiếu điều kiện kỹ thuật cho sản phẩm OCOP xuất khẩu":
    "Technical compliance benchmark for export-ready OCOP products",
  "Hằng năm": "Annual",
  "Hàng năm": "Annual",
  "Hàng năm + Kiểm tra đột xuất": "Annual + Unannounced audit",
  "1 năm": "1 year",
  "1 - 3 năm": "1 - 3 years",
  "3 năm": "3 years",
  "Thực hành Nông nghiệp Tốt Toàn cầu": "Good Agricultural Practices (GlobalGAP)",
  "Chứng nhận Hữu cơ Bộ Nông nghiệp Hoa Kỳ": "USDA National Organic Program",
  "Tiêu chuẩn Nông nghiệp Hữu cơ Liên minh Châu Âu": "European Union Organic Regulation",
  "Chứng nhận Chuẩn Hồi giáo Quốc tế": "International Halal Certification (JAKIM/GCC)",
  "Tiêu chuẩn Nông nghiệp Nhật Bản": "Japanese Agricultural Standards (JAS Organic)",

  // Destinations & GIS Map
  "DU LỊCH NÔNG THÔN & DI SẢN BẢN ĐỊA": "RURAL TOURISM & LOCAL HERITAGE",
  "Điểm Đến & Du Lịch Văn Hóa Nông Thôn OCOP": "OCOP Rural Tourism & Cultural Destinations",
  "Khám phá không gian văn hóa bản địa, vùng trồng trọt di sản và mạng lưới làng nghề truyền thống gắn liền với hệ sinh thái sản phẩm OCOP đạt chuẩn quốc gia.":
    "Explore indigenous cultural spaces, heritage growing regions, and traditional craft villages linked to certified OCOP products.",
  "Tất cả địa phương": "All locations",
  "Trekking vùng nguyên liệu hữu cơ, miệt vườn trái cây và du lịch cộng đồng nông thôn.":
    "Explore organic raw-material zones, fruit orchards, and authentic rural community tourism.",
  "Làng nghề truyền thống Việt Nam": "Vietnam Traditional Craft Villages",
  "Gốm sứ, dệt lụa, mây tre đan, điêu khắc đá — nơi bảo tồn hồn cốt văn hóa nghìn năm.":
    "Ceramics, silk weaving, bamboo rattan, and stone carving — preserving millennia of heritage.",
  "Chưa tìm thấy điểm đến phù hợp": "No matching destinations found",
  "Hiện chưa có điểm đến du lịch hoặc làng nghề nào theo tiêu chí bạn vừa chọn. Hãy thử xóa bớt bộ lọc.":
    "No tourism destinations or craft villages match your current selection. Try clearing filters.",
  "Hệ thống Địa lý Dữ liệu & Phân bố Không gian Bản địa (Phase 2 GIS)":
    "Geospatial Data & Heritage Distribution System (Phase 2 GIS)",
  "Bản đồ OCOP Việt Nam: Số hóa không gian văn hóa & sản vật toàn quốc":
    "Vietnam OCOP Map: Digitizing Cultural Spaces & Regional Specialties Nationwide",
  "Hệ thống bản đồ tương tác trực quan tra cứu tọa độ địa lý, chỉ dẫn địa lý (GI), hệ sinh thái làng nghề di sản và các điểm đến trải nghiệm sản phẩm OCOP đạt sao trên toàn quốc. Nền tảng tư liệu địa lý nông nghiệp thuộc Cổng thông tin OCOP Việt Nam điện tử.":
    "Interactive GIS workspace for inspecting coordinates, geographical indications (GI), heritage craft villages, and certified OCOP experiential destinations across Vietnam.",
  "Độ phủ hành chính": "Administrative Coverage",
  "Tỉnh, thành phố đã hoàn tất số hóa tọa độ GIS chuẩn":
    "Provinces & cities digitized with standardized GIS coordinates",
  "6 thành phố trực thuộc TW & 28 tỉnh đã số hóa tọa độ GIS chuẩn":
    "6 centrally governed cities & 28 provinces digitized with standardized GIS coordinates",
  "Chủ thể & Vùng nguyên liệu": "Producers & Raw Material Zones",
  "Hợp tác xã & Cơ sở chế biến nông sản đạt chứng nhận OCOP":
    "Certified OCOP cooperatives & agricultural processing facilities",
  "Di sản bách nghệ": "Craft Heritage",
  "Tọa độ làng nghề truyền thống và dòng họ nghệ nhân kế nghiệp":
    "Coordinates of traditional craft villages and artisan lineages",
  "Điểm du lịch OCOP": "OCOP Tourism Sites",
  "Điểm đến trải nghiệm nông thôn gắn kết chuỗi văn hóa bản địa":
    "Rural experiential destinations connected with local culture",
  "BẢN ĐỒ VIỆT NAM": "VIETNAM MAP",
  "Không gian Đặc sản, Làng nghề & Điểm đến 34 Tỉnh/Thành":
    "Specialties, Craft Villages & Destinations across 34 Provinces",
  "🗺️ Tất cả": "🗺️ All Layers",
  "⭐ Đặc sản OCOP": "⭐ OCOP Specialties",
  "🏺 Làng nghề": "🏺 Craft Villages",
  "🌿 Điểm đến": "🌿 Destinations",
  "Mức 0": "Level 0",
  "Mức 1.5": "Level 1.5",
  "Mức 2": "Level 2",
  "Mức 3": "Level 3",
  "Mức 0: Tổng quan 3 Miền": "Level 0: 3-Region Overview",
  "Mức 1.5: Ranh giới & Tên 34 tỉnh": "Level 1.5: Boundaries & 34 Province Names",
  "Mức 2: Mỗi tỉnh 1 đại diện": "Level 2: 1 Representative per Province",
  "Mức 3: Chi tiết từng khu vực trong tỉnh": "Level 3: Detailed Items Inside Province",
  "Cuộn chuột để chuyển Mức 0 → 1.5 → 2 → 3":
    "Scroll mouse wheel to zoom Level 0 → 1.5 → 2 → 3",
  "Hồ sơ Địa phương": "Local Dossier",
  "Đặc sản OCOP": "OCOP Specialty",
  "Chi tiết →": "Details →",
  "Hồ sơ địa phương điển hình": "Representative Local Dossiers",
  "Danh mục Phân bổ Tọa độ theo Tỉnh/Thành Tiêu biểu":
    "Spatial Distribution by Representative Provinces & Cities",
  "Hiển thị 6 hồ sơ không gian hoàn thiện cấu trúc dữ liệu di sản & GIS":
    "Showing 6 curated spatial dossiers with complete GIS & heritage profiles",
  "Làng nghề số hóa": "Digitized craft villages",
  "Khám phá": "Explore",
  "Trắc đồ phân bố địa sinh thái": "Eco-Altitude Spatial Profile",
  "Mật độ sản phẩm OCOP 4–5 sao theo độ cao địa hình (Việt Nam 2026)":
    "4–5 Star OCOP Product Density by Elevation (Vietnam 2026)",
  "Khảo sát 2.140 sản phẩm đạt chuẩn quốc gia và cấp tỉnh phân bổ từ vùng ven biển đến rẻo cao trên 1.500m.":
    "Survey of 2,140 national and provincial certified products spanning coastal deltas to highlands above 1,500m.",
  "Vùng cao > 1.200m (Dược liệu, Trà cổ thụ Shan tuyết)":
    "Highlands > 1,200m (Medicinal herbs, Ancient Shan Tuyet tea)",
  "Vùng đồi gò 500m - 1.200m (Cà phê, Mắc ca, Chè búp)":
    "Midlands & Hills 500m - 1,200m (Coffee, Macadamia, Tea)",
  "Đồng bằng phù sa 0m - 500m (Lúa đặc sản, Bách nghệ)":
    "Alluvial Plains 0m - 500m (Specialty rice, Traditional crafts)",
  "Vùng ven biển & Rừng ngập mặn (Thủy sản sinh thái, Muối)":
    "Coastal & Mangrove Zones (Eco-seafood, Sea salt)",
  "Đọc toàn văn bài luận địa lý nông nghiệp":
    "Read full agricultural geography essay",
  "Nguồn: Viện Quy hoạch & Dữ liệu Nông thôn Quốc gia, xử lý định vị GIS tháng 02/2026.":
    "Source: National Institute of Rural Planning & Data, GIS positioning processed Feb 2026.",
  "Chuyên đề nghiên cứu địa văn hóa": "Geocultural Research Essay",
  "Đọc bản đồ OCOP: Khi thổ nhưỡng và tiểu khí hậu định hình chuỗi giá trị nông sản độc bản":
    "Reading the OCOP Map: How Terroir and Microclimate Shape Unique Agricultural Value Chains",
  "Quan sát tấm bản đồ OCOP toàn quốc không đơn thuần là đếm các chấm định vị hành chính. Đó là chuyến du hành xuyên qua các tầng trầm tích sinh thái: từ lớp mùn nguyên sinh trên dãy Hoàng Liên Sơn nuôi dưỡng cội trà Shan Tuyết cổ thụ, qua vùng đất sét sông Đáy làm nên gốm sứ truyền thống, đến thổ nhưỡng đất đỏ bazan cao nguyên Tây Nguyên hay nước lợ phù sa cửa biển Cửu Long.":
    "Reading Vietnam's national OCOP map goes far beyond counting administrative markers. It is a journey through ecological strata: from ancient humus in the Hoang Lien Son range nourishing centuries-old Shan Tuyet tea trees, to Day River clay crafting traditional ceramics, basaltic Central Highlands plateaus, and fertile Mekong estuaries.",
  "Mỗi ngôi sao OCOP gắn trên bản đồ là một lời khẳng định về chủ quyền tri thức bản địa—nơi mà công nghệ số hóa GIS đang giúp lưu giữ nguyên vẹn tọa độ của từng gốc quế Trà My, từng giàn tiêu Phú Quốc và từng lò nung thủ công trước nguy cơ mai một của thời đại công nghiệp hóa.":
    "Every OCOP star pinned on this map affirms indigenous knowledge—where GIS digitization preserves the exact coordinates of Tra My cinnamon groves, Phu Quoc pepper farms, and artisan kilns for future generations.",

  // Search Page
  "CỔNG TRA CỨU DỮ LIỆU QUỐC GIA": "NATIONAL DATA SEARCH PORTAL",
  "Tra Cứu & Tìm Kiếm Dữ Liệu OCOP": "Search & Explore OCOP Archives",
  "Tìm kiếm nhanh sản phẩm OCOP đạt sao, câu chuyện văn hóa, điểm đến du lịch, sự kiện và văn bản chính sách.":
    "Quickly search star-rated OCOP products, cultural stories, destinations, trade events, and policy documents.",
  "Tìm sản phẩm, câu chuyện, làng nghề, sự kiện, văn bản...":
    "Search products, stories, craft villages, events, policies...",
  "Bài viết & Tin tức": "Articles & News",
  "Văn bản chính sách": "Policy Documents",
  "Nhập từ khóa để tra cứu": "Enter a keyword to search",
  "Tìm kiếm nhanh thông tin sản phẩm OCOP đạt sao, câu chuyện văn hóa, điểm đến du lịch, sự kiện xúc tiến thương mại và văn bản pháp lý.":
    "Quickly search star-rated OCOP products, cultural stories, tourism destinations, trade events, and legal policies.",
  "Không tìm thấy kết quả phù hợp": "No matching results found",

  // Submissions & Tracking
  "CỔNG TIẾP NHẬN TRỰC TUYẾN": "ONLINE SUBMISSION PORTAL",
  "Cổng Tiếp Nhận Dữ Liệu & Hồ Sơ OCOP": "OCOP Dossier & Article Submission Portal",
  "Nơi tiếp nhận bài viết đóng góp từ bạn đọc, hồ sơ số hóa chủ thể và sản phẩm OCOP từ các địa phương trên toàn quốc.":
    "Submit contributed articles, producer profiles, and OCOP product dossiers from provinces across Vietnam.",
  "Gửi bài / Hồ sơ": "Submit Article / Dossier",
  "Tra cứu trạng thái": "Track Submission",
  "1. Phân Loại Nội Dung Tiếp Nhận": "1. Submission Category",
  "Mục đích gửi": "Submission Purpose",
  "Bài viết / Tin tức / Câu chuyện": "Article / News / Story",
  "Hồ sơ Chủ thể OCOP / Sản phẩm": "OCOP Producer / Product Dossier",
  "Liên hệ Quảng bá & Xúc tiến": "Trade Promotion & Advertising Inquiry",
  "Góp ý & Phản ánh độc giả": "Reader Feedback & Comments",
  "Địa phương liên quan": "Related Province / City",
  "-- Toàn quốc / Chưa xác định --": "-- Nationwide / Unspecified --",
  "2. Thông Tin Người Gửi & Đơn Vị": "2. Submitter & Organization Details",
  "Họ và tên": "Full Name",
  "Nguyễn Văn A": "Nguyen Van A",
  "Cơ quan / Hợp tác xã / Doanh nghiệp": "Organization / Cooperative / Company",
  "HTX Nông nghiệp Tân Cương": "Tan Cuong Agricultural Cooperative",
  "Số điện thoại liên hệ": "Contact Phone Number",
  "0912 345 678 (4 - 3 - 3)": "0912 345 678 (10 digits)",
  "Địa chỉ email nhận phản hồi": "Contact Email Address",
  "3. Nội Dung Bài Viết / Hồ Sơ": "3. Article / Dossier Content",
  "Tiêu đề bài viết / Tên hồ sơ": "Article Title / Dossier Name",
  "Ví dụ: Giới thiệu mô hình sản xuất Chè hữu cơ OCOP 5 sao tại Tân Cương":
    "E.g. Introducing the 5-Star Organic Tea OCOP Model in Tan Cuong",
  "Tóm tắt nội dung": "Executive Summary",
  "Tóm tắt ngắn gọn mục đích và điểm cốt lõi của thông tin (1–3 câu)":
    "Briefly summarize the core topic and purpose (1–3 sentences)",
  "Nội dung chi tiết": "Detailed Content",
  "Nhập toàn văn bài viết hoặc mô tả đầy đủ về chủ thể, sản phẩm, quy trình sản xuất...":
    "Enter full article text or detailed description of producer, product, and production process...",
  "4. Tệp Đính Kèm (Ảnh & Tài Liệu)": "4. File Attachments (Images & Documents)",
  "Tối đa 5 tệp (JPG, PNG, WebP, PDF, DOCX). Dung lượng tối đa 20MB/tệp, tổng không quá 50MB.":
    "Up to 5 files (JPG, PNG, WebP, PDF, DOCX). Max 20MB per file, 50MB total.",
  "Nhấn để chọn tệp từ máy tính": "Click to browse files from your device",
  "Xóa tệp": "Remove file",
  "Gửi Hồ Sơ & Bài Viết": "Submit Dossier & Article",
  "Đang gửi hồ sơ tới Tòa soạn...": "Submitting to Editorial Board...",
  "Tra Cứu Trạng Thái Xử Lý Hồ Sơ": "Track Submission Status",
  "Nhập mã theo dõi được cấp sau khi gửi bài cùng email người gửi để xem tiến độ tiếp nhận từ Ban Biên tập.":
    "Enter the tracking code issued after submission along with your email to check review status.",
  "Mã theo dõi hồ sơ": "Tracking Code",
  "Ví dụ: OCOP-2026-AB12CD": "Example: OCOP-2026-AB12CD",
  "Email đăng ký gửi bài": "Registered Submitter Email",
  "Đang tra cứu hệ thống...": "Checking system...",
  "Tra Cứu Tiến Độ": "Check Status",
  "Mã hồ sơ:": "Tracking Code:",
  "ĐÃ DUYỆT": "APPROVED",
  "ĐANG XỬ LÝ": "IN REVIEW",
  "CHƯA PHÙ HỢP": "DECLINED",
  "Xem nội dung đã đăng tải": "View published content",
  "Gửi Hồ Sơ Thành Công!": "Submission Received Successfully!",
  "Mã theo dõi hồ sơ của bạn:": "Your Tracking Code:",
  "Sao chép mã": "Copy code",
  "Gửi thêm hồ sơ khác": "Submit another dossier",
  "Vui lòng chọn loại hồ sơ gửi.": "Please select a submission type.",
  "Họ và tên người gửi phải có ít nhất 2 ký tự.":
    "Submitter name must be at least 2 characters.",
  "Họ và tên không được quá 100 ký tự.":
    "Submitter name must not exceed 100 characters.",
  "Số điện thoại phải gồm 10–11 chữ số (VD: 0912 345 678).":
    "Phone number must contain 10–11 digits (e.g., 0912 345 678).",
  "Địa chỉ email không đúng định dạng.": "Invalid email address format.",
  "Tiêu đề hồ sơ / bài viết phải có ít nhất 5 ký tự.":
    "Title must be at least 5 characters.",
  "Tiêu đề không được quá 350 ký tự.":
    "Title must not exceed 350 characters.",
  "Tóm tắt nội dung phải có ít nhất 10 ký tự.":
    "Summary must be at least 10 characters.",
  "Tóm tắt không được quá 1000 ký tự.":
    "Summary must not exceed 1,000 characters.",
  "Nội dung chi tiết phải có ít nhất 20 ký tự.":
    "Detailed content must be at least 20 characters.",
  "Nội dung chi tiết không được quá 20.000 ký tự.":
    "Detailed content must not exceed 20,000 characters.",
  "Bạn cần đồng ý với điều khoản sử dụng và chính sách bảo mật.":
    "You must agree to the Terms of Use and Privacy Policy.",
  "Chỉ được đính kèm tối đa 5 tệp tài liệu.":
    "You can attach up to 5 files maximum.",
  "Tổng dung lượng các tệp vượt quá 50MB.":
    "Total attachment size exceeds 50MB.",
  "Trang": "Page",
  "mục": "items",
  "kết quả": "results",
  "Kết quả cho từ khóa": "Results for keyword",
  "Bài viết": "Article",
  "Chủ thể": "Producer",
  "Cấp Quốc Gia": "National Level",
  "Cấp Tỉnh / TP": "Provincial Level",
  "Cấp Huyện / TX": "District Level",
  "Sản phẩm 5 Sao (Thủ tướng phê duyệt)":
    "5-Star Products (Prime Minister Certified)",
  "Sản phẩm 4 Sao (UBND tỉnh công nhận)":
    "4-Star Products (Provincial Certified)",
  "Sản phẩm 3 Sao (Thế mạnh đặc sản địa phương)":
    "3-Star Products (Local Specialties)",
  "100% Đạt chuẩn xuất khẩu và bảo hộ SHTT":
    "100% Export-ready & IP Protected",
  "Tiềm năng nâng hạng lên 5 sao quốc gia":
    "Eligible for 5-Star National Upgrade",
  "Nền tảng chuỗi giá trị nông thôn bền vững":
    "Foundation of Sustainable Rural Value Chains",
  "Xem tất cả sản phẩm theo sao": "View all star-rated products",
  "Không có sản phẩm nào cho tiêu chí này": "No products found for this filter",
  "Vui lòng thử chọn hạng sao khác hoặc tỉnh thành khác.":
    "Please try selecting another star rating or province.",
  "Kho tư liệu phóng sự & Ký sự hình ảnh":
    "Visual Journalism & Documentary Archive",
  "tác phẩm": "features",
  "Phóng sự tài liệu": "Documentary Feature",
  "Xem chi tiết phóng sự": "Watch documentary",
  "Chưa có phóng sự nào": "No multimedia stories yet",
  "Các tác phẩm phóng sự đa phương tiện đang được hoàn thiện sản xuất.":
    "New multimedia documentaries are currently in production.",
  "Tải lại trang": "Reload page",
  "Hồ sơ di sản": "Heritage Dossier",
  "Vui lòng quay lại sau hoặc khám phá các chuyên mục khác.":
    "Please check back later or explore other sections.",
  "Chưa có câu chuyện phù hợp": "No matching stories found",
  "Văn hóa & Bản địa": "Culture & Local Heritage",
  "Tin tức OCOP": "OCOP News",
  "Điểm đến OCOP": "OCOP Destination",
  "Dịch vụ du lịch nông thôn": "Rural Tourism Services",
  "Sinh vật cảnh": "Ornamental Plants & Pets",
  "Chuyên trang thông tin điện tử cập nhật hoạt động phát triển sản phẩm và giá trị văn hóa OCOP Việt Nam.":
    "Official digital publication covering Vietnam OCOP product development and cultural heritage.",
  "Sản phẩm đạt chứng nhận OCOP được tuyển chọn từ nguồn nguyên liệu bản địa đặc trưng.":
    "Certified OCOP specialty selected from authentic local ingredients.",
  "Hành trình khám phá không gian văn hóa, làng nghề truyền thống và sinh thái nông thôn đặc sắc.":
    "Journey through cultural heritage spaces, traditional craft villages, and eco-rural landscapes.",
  "Nhịp đập chính sách, hoạt động xúc tiến thương mại và chuyển động OCOP trên toàn quốc.":
    "Latest policy pulses, trade promotion events, and OCOP highlights nationwide.",
  "Khám phá các sản phẩm OCOP đạt chuẩn 3–5 sao từ khắp các vùng miền trên cả nước.":
    "Discover 3-to-5-star nationally certified OCOP specialties from all regions of Vietnam.",
  "Hành trình khởi nghiệp, văn hóa tinh hoa bản địa và những con người tâm huyết gìn giữ nghề truyền thống.":
    "Entrepreneurial journeys, local cultural essence, and dedicated guardians of traditional crafts.",
  "Kết nối các làng nghề cổ truyền, tuyến du lịch sinh thái nông nghiệp và điểm đến trải nghiệm văn hóa bản địa.":
    "Connecting heritage craft villages, agri-ecotourism trails, and authentic cultural destinations.",
  "Ký sự OCOP": "OCOP Feature",
};

export function tr(text: string | null | undefined, locale: AppLocale): string {
  if (!text) return "";
  if (locale !== "en") return text;

  const normalized = text
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return text;
  if (VI_TO_EN_MAP[normalized]) {
    return VI_TO_EN_MAP[normalized];
  }

  // Dynamic patterns
  let match: RegExpMatchArray | null;

  match = normalized.match(/^(\d+)\s*phút đọc$/i);
  if (match) return `${match[1]} min read`;

  match = normalized.match(/^(\d+)\s*phút theo dõi$/i);
  if (match) return `${match[1]} min watch`;

  match = normalized.match(/^(\d+)\s*sao OCOP$/i);
  if (match) return `${match[1]}-Star OCOP`;

  match = normalized.match(/^(\d+)\s*Sao$/i);
  if (match) return `${match[1]} Stars`;

  match = normalized.match(/^Sản phẩm OCOP\s+(\d+)\s*Sao$/i);
  if (match) return `${match[1]}-Star OCOP Products`;

  match = normalized.match(/^Năm\s+(\d{4})$/i);
  if (match) return `Year ${match[1]}`;

  match = normalized.match(/^Th(\d{1,2})$/i);
  if (match) {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const idx = Number(match[1]) - 1;
    if (idx >= 0 && idx < 12) return months[idx];
  }

  match = normalized.match(/^Tìm\s+(.+)\.\.\.$/i);
  if (match) {
    const inner = tr(match[1], locale).toLowerCase();
    return `Search ${inner}...`;
  }

  match = normalized.match(/^Ban hành:\s*(.+)$/i);
  if (match) return `Issued: ${match[1]}`;

  match = normalized.match(/^Cơ quan ban hành:\s*(.+)$/i);
  if (match) return `Issuing authority: ${match[1]}`;

  match = normalized.match(/^Người ký:\s*(.+)$/i);
  if (match) return `Signer: ${match[1]}`;

  match = normalized.match(/^Số:\s*(.+)$/i);
  if (match) return `No.: ${match[1]}`;

  match = normalized.match(/^Số ký hiệu:\s*(.+)$/i);
  if (match) return `Doc No.: ${match[1]}`;

  match = normalized.match(/^Sản phẩm tại\s+(.+)$/i);
  if (match) return `Products in ${match[1]}`;

  match = normalized.match(/^(\d+)\s*điểm tiêu biểu$/i);
  if (match) return `${match[1]} featured sites`;

  match = normalized.match(/^Đã chọn\s+(\d+)\/5\s+tệp$/i);
  if (match) return `Selected ${match[1]}/5 files`;

  match = normalized.match(/^Sẵn sàng:\s*(\d+)%\s*\((\d+\/\d+)\)$/i);
  if (match) return `Readiness: ${match[1]}% (${match[2]})`;

  match = normalized.match(/^Thời hạn chứng chỉ:\s*(.+)$/i);
  if (match) return `Certificate validity: ${tr(match[1], locale)}`;

  match = normalized.match(/^Tần suất đánh giá:\s*(.+)$/i);
  if (match) return `Audit frequency: ${tr(match[1], locale)}`;

  match = normalized.match(/^Đang hiển thị:\s*(.+)$/i);
  if (match) return `Active scale: ${match[1]}`;

  return text;
}
