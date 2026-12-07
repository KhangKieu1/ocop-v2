import { withPayload } from '@payloadcms/next/withPayload';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    loader: 'custom',
    loaderFile: './src/lib/media-loader.ts',
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '127.0.0.1:3000', '*.trycloudflare.com'],
    },
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/vi',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/tin-tuc',
        destination: '/:locale/tin-tuc-su-kien',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/tin-tuc/chinh-sach',
        destination: '/:locale/tin-tuc-su-kien/chinh-sach-va-co-che',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/tin-tuc/xuc-tien-thuong-mai',
        destination: '/:locale/tin-tuc-su-kien/xuc-tien-thuong-mai',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/tin-tuc/ocop-dia-phuong',
        destination: '/:locale/tin-tuc-su-kien/ocop-dia-phuong',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/san-pham',
        destination: '/:locale/san-pham-ocop',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/san-pham/nong-san-thuc-pham',
        destination: '/:locale/san-pham-ocop/nong-san-va-thuc-pham',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/san-pham/duoc-lieu-suc-khoe',
        destination: '/:locale/san-pham-ocop/duoc-lieu-va-san-pham-suc-khoe',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/san-pham/thu-cong-my-nghe',
        destination: '/:locale/san-pham-ocop/thu-cong-my-nghe',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/san-pham/theo-sao',
        destination: '/:locale/san-pham-ocop/san-pham-theo-sao',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/chu-the-ocop',
        destination: '/:locale/san-pham-ocop',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/chu-the-ocop/:slug',
        destination: '/:locale/san-pham-ocop',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/ocop-hoi-nhap/xuat-khau',
        destination: '/:locale/ocop-hoi-nhap/xuat-khau-va-thi-truong-quoc-te',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/ocop-hoi-nhap/tieu-chuan-quoc-te',
        destination: '/:locale/ocop-hoi-nhap/tieu-chuan-va-chung-nhan-quoc-te',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/ocop-hoi-nhap/chuyen-doi-so',
        destination: '/:locale/ocop-hoi-nhap/chuyen-doi-so-ocop',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/cau-chuyen-ocop/van-hoa-ban-dia',
        destination: '/:locale/cau-chuyen-ocop/van-hoa-tinh-hoa-ban-dia',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/cau-chuyen-ocop/phong-su',
        destination: '/:locale/cau-chuyen-ocop/phong-su-da-phuong-tien',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/cau-chuyen-ocop/hanh-trinh-chu-the',
        destination: '/:locale/cau-chuyen-ocop/hanh-trinh-chu-the-ocop',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/diem-den-du-lich/du-lich-sinh-thai',
        destination: '/:locale/diem-den-du-lich/du-lich-sinh-thai-trai-nghiem-ocop',
        permanent: false,
      },
      {
        source: '/:locale(vi|en)/diem-den-du-lich/lang-nghe',
        destination: '/:locale/diem-den-du-lich/lang-nghe-truyen-thong',
        permanent: false,
      },
    ];
  },
};

export default withPayload(nextConfig);
