import { describe, expect, it } from 'vitest';
import { normalize, slugify } from './normalize';

describe('normalize', () => {
  it('normalizes Vietnamese accents and đ/Đ to plain lowercase text', () => {
    expect(normalize('Trà Tân Cương')).toBe('tra tan cuong');
    expect(normalize('Đắk Lắk - Đồng Tháp')).toBe('dak lak dong thap');
    expect(normalize('  Sâm   Ngọc   Linh  (Quảng Nam) ')).toBe('sam ngoc linh quang nam');
  });

  it('returns empty string for empty input', () => {
    expect(normalize('')).toBe('');
  });
});

describe('slugify', () => {
  it('converts Vietnamese titles into URL-safe slugs', () => {
    expect(slugify('Trà Tân Cương Thái Nguyên')).toBe('tra-tan-cuong-thai-nguyen');
    expect(slugify('Đặc sản Đồng Bằng Sông Cửu Long!')).toBe('dac-san-dong-bang-song-cuu-long');
    expect(slugify('  ---Gốm Bát Tràng 2026---  ')).toBe('gom-bat-trang-2026');
  });

  it('returns empty string for empty input', () => {
    expect(slugify('')).toBe('');
  });
});
