import './patch-next-env';
import { getPayload, type Payload } from 'payload';
import configPromise from '../payload.config';
import { LANDING_PAGES_SEED } from './landing-pages';
import provincesData from './provinces.json';

export async function runSeed(payloadInstance?: Payload): Promise<void> {
  const payload = payloadInstance ?? (await getPayload({ config: configPromise }));

  payload.logger.info('Bắt đầu khởi tạo dữ liệu nền (Seed) cho OCOP CMS...');

  // 1. Seed initial Admin user (idempotent)
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@ocopvietnam.vn';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'OcopAdmin@2026!Secure';

  const existingAdmin = await payload.find({
    collection: 'users',
    where: {
      email: { equals: adminEmail },
    },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });

  if (existingAdmin.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: {
        name: 'Quản trị hệ thống OCOP',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        isActive: true,
        mustChangePassword: true,
      },
      overrideAccess: true,
    });
    payload.logger.info(`Đã tạo tài khoản admin mặc định: ${adminEmail}`);
  } else {
    payload.logger.info(`Tài khoản admin (${adminEmail}) đã tồn tại, bỏ qua.`);
  }

  // 2. Seed 34 Provinces from src/seed/provinces.json (idempotent)
  let provinceCreatedCount = 0;
  for (const prov of provincesData) {
    const existingProv = await payload.find({
      collection: 'provinces',
      where: {
        or: [
          { code: { equals: prov.code } },
          { slug: { equals: prov.slug } },
        ],
      },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });

    const firstProv = existingProv.docs[0];
    if (!firstProv) {
      await payload.create({
        collection: 'provinces',
        data: {
          name: prov.name,
          slug: prov.slug,
          code: prov.code,
          region: prov.region as 'BAC' | 'TRUNG' | 'NAM',
          sortOrder: prov.sortOrder,
        },
        overrideAccess: true,
      });
      provinceCreatedCount += 1;
    } else {
      await payload.update({
        collection: 'provinces',
        id: firstProv.id,
        data: {
          name: prov.name,
          slug: prov.slug,
          code: prov.code,
          region: prov.region as 'BAC' | 'TRUNG' | 'NAM',
          sortOrder: prov.sortOrder,
        },
        overrideAccess: true,
      });
    }
  }
  payload.logger.info(
    `Đã đồng bộ ${provincesData.length} tỉnh/thành phố (tạo mới: ${provinceCreatedCount}).`,
  );

  // 3. Seed 22 Landing Pages (idempotent)
  let landingCreatedCount = 0;
  for (const item of LANDING_PAGES_SEED) {
    const existingLanding = await payload.find({
      collection: 'landing-pages',
      where: {
        key: { equals: item.key },
      },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });

    if (existingLanding.totalDocs === 0) {
      await payload.create({
        collection: 'landing-pages',
        data: {
          key: item.key,
          heading: item.heading,
          intro: item.intro,
          _status: 'published',
        },
        overrideAccess: true,
      });
      landingCreatedCount += 1;
    }
  }
  payload.logger.info(
    `Đã đồng bộ ${LANDING_PAGES_SEED.length} trang chuyên mục landing-pages (tạo mới: ${landingCreatedCount}).`,
  );

  // 4. Initialize Global `site-settings` (idempotent)
  const currentSettings = await payload.findGlobal({
    slug: 'site-settings',
    overrideAccess: true,
  });

  if (!currentSettings?.siteName) {
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        siteName: 'Cổng Thông tin Điện tử OCOP Việt Nam',
        tagline: 'Chuyên trang Tạp chí Điện tử — Tri thức Bản địa & Di sản Nông thôn',
        hotline: '024 3825 0000',
        contactEmail: 'banbientap@ocopvietnam.vn',
        address: 'Số 2 Ngọc Hà, Quận Ba Đình, Thành phố Hà Nội',
        editorialContact: {
          name: 'Ban Biên tập Cổng Thông tin Điện tử OCOP Việt Nam',
          email: 'toasoan@ocopvietnam.vn',
          phone: '024 3825 0000',
          hours: 'Thứ Hai – Thứ Sáu: 08:00 – 17:30',
        },
        announcement: {
          enabled: false,
          text: '',
        },
        footerNote:
          '© 2026 Cổng Thông tin Điện tử OCOP Việt Nam. Bảo lưu mọi quyền. Nội dung lưu trữ theo quy chuẩn 10 năm.',
      },
      overrideAccess: true,
    });
    payload.logger.info('Đã khởi tạo cấu hình mặc định cho Global site-settings.');
  }

  // 5. Initialize Global `home` (idempotent)
  const currentHome = await payload.findGlobal({
    slug: 'home',
    overrideAccess: true,
  });

  if (!currentHome?.layout || currentHome.layout.length === 0) {
    await payload.updateGlobal({
      slug: 'home',
      data: {
        layout: [
          {
            blockType: 'hero',
            eyebrow: 'CHUYÊN TRANG TẠP CHÍ ĐIỆN TỬ OCOP VIỆT NAM',
            heading: 'Đánh thức Tinh hoa Bản địa & Di sản Nông thôn Việt Nam',
            subheading:
              'Không gian lưu trữ và lan tỏa câu chuyện văn hóa, sản vật đạt chuẩn 3–5 sao và hành trình hội nhập của các chủ thể OCOP trên 34 tỉnh, thành phố.',
            primaryCta: {
              label: 'Khám phá Sản phẩm OCOP',
              href: '/vi/san-pham-ocop',
            },
            secondaryCta: {
              label: 'Gửi Hồ sơ & Bài viết',
              href: '/vi/gui-bai-ho-so-ocop',
            },
          },
          {
            blockType: 'kpiStats',
            items: [
              {
                value: '14.000+',
                label: 'Sản phẩm OCOP 3–5 sao',
                note: 'Công nhận trên toàn quốc',
              },
              {
                value: '7.800+',
                label: 'Chủ thể OCOP',
                note: 'HTX, Doanh nghiệp & Hộ sản xuất',
              },
              {
                value: '34',
                label: 'Tỉnh / Thành phố',
                note: 'Không gian văn hóa vùng miền',
              },
            ],
          },
          {
            blockType: 'featuredNews',
            heading: 'Tin tức & Sự kiện tiêu điểm',
            mode: 'auto',
            limit: 6,
          },
          {
            blockType: 'featuredProducts',
            heading: 'Sản phẩm OCOP tiêu biểu',
            mode: 'auto',
            limit: 6,
          },
          {
            blockType: 'featuredStories',
            heading: 'Câu chuyện OCOP & Tinh hoa bản địa',
            mode: 'auto',
            limit: 4,
          },
          {
            blockType: 'featuredDestinations',
            heading: 'Điểm đến, Làng nghề & Du lịch sinh thái',
            mode: 'auto',
            limit: 4,
          },
        ],
        seo: {
          title: 'Cổng Thông tin Điện tử OCOP Việt Nam — Tinh hoa Sản vật & Di sản Bản địa',
          description:
            'Chuyên trang tạp chí điện tử giới thiệu sản phẩm OCOP 3–5 sao, chủ thể OCOP, câu chuyện văn hóa làng nghề và du lịch sinh thái nông thôn trên 34 tỉnh, thành phố.',
        },
        _status: 'published',
      },
      overrideAccess: true,
    });
    payload.logger.info('Đã khởi tạo cấu trúc mặc định cho Global home.');
  }

  payload.logger.info('Hoàn tất khởi tạo dữ liệu nền (Seed) thành công!');
}
