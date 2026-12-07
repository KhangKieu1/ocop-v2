import { describe, expect, it } from 'vitest';
import { getDocPath } from './paths';

describe('getDocPath', () => {
  it('resolves article paths by kind', () => {
    expect(getDocPath('articles', { slug: 'hoi-nghi-ocop', kind: 'NEWS' })).toBe(
      '/tin-tuc-su-kien/tin-tuc/hoi-nghi-ocop',
    );
    expect(getDocPath('articles', { slug: 'nghe-nhan-tra', kind: 'STORY' })).toBe(
      '/cau-chuyen-ocop/nghe-nhan-tra',
    );
    expect(getDocPath('articles', { slug: 'xuat-khau-eu', kind: 'INTEGRATION' })).toBe(
      '/ocop-hoi-nhap/xuat-khau-eu',
    );
  });

  it('resolves other public collections', () => {
    expect(getDocPath('events', { slug: 'hoi-cho-2026' })).toBe(
      '/tin-tuc-su-kien/su-kien/hoi-cho-2026',
    );
    expect(getDocPath('legal-documents', { slug: 'qd-919-ttg' })).toBe(
      '/tin-tuc-su-kien/chinh-sach-va-co-che/qd-919-ttg',
    );
    expect(getDocPath('products', { slug: 'tra-tan-cuong' })).toBe(
      '/san-pham-ocop/tra-tan-cuong',
    );
    expect(getDocPath('producers', { slug: 'htx-tan-cuong' })).toBe(
      '/chu-the-ocop/htx-tan-cuong',
    );
    expect(getDocPath('destinations', { slug: 'lang-gom-bat-trang', kind: 'CRAFT_VILLAGE' })).toBe(
      '/diem-den-du-lich/lang-gom-bat-trang',
    );
  });

  it('resolves landing-pages by key', () => {
    expect(getDocPath('landing-pages', { key: 'products-herbal' })).toBe(
      '/san-pham-ocop/duoc-lieu-va-san-pham-suc-khoe',
    );
    expect(getDocPath('landing-pages', { key: 'submission-page' })).toBe('/gui-bai-ho-so-ocop');
  });
});
