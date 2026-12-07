import Link from 'next/link';

export default function FrontendHomePage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Cổng Thông tin Điện tử OCOP Việt Nam</h1>
      <p>Hệ thống CMS &amp; Backend Payload 3.x + Next.js 16 đã sẵn sàng.</p>
      <p>
        <Link href="/admin">Truy cập trang Quản trị CMS (/admin)</Link>
      </p>
    </main>
  );
}
