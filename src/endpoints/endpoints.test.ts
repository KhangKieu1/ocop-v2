import { describe, expect, it, vi } from 'vitest';
import { normalizePhoneNumber, trackEndpoint } from './track';
import { validateSafeHref, validateVideoEmbedUrl } from '../lib/validators';

describe('URL & Embed Validators (Checklist A8)', () => {
  it('validates safe internal and https hrefs', () => {
    expect(validateSafeHref('/san-pham-ocop/tra-tan-cuong')).toBe(true);
    expect(validateSafeHref('https://ocopvietnam.vn')).toBe(true);
    expect(validateSafeHref('mailto:banbientap@ocopvietnam.vn')).toBe(true);
    expect(validateSafeHref('//evil.com')).toContain('không hợp lệ');
    expect(validateSafeHref('javascript:alert(1)')).toContain('https://');
    expect(validateSafeHref('not-a-valid-url')).toContain('bắt đầu bằng');
    expect(validateSafeHref('http://insecure.example.com')).toContain('https://');
  });

  it('validates YouTube and Vimeo embed URLs only', () => {
    expect(validateVideoEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(true);
    expect(validateVideoEmbedUrl('https://youtu.be/dQw4w9WgXcQ')).toBe(true);
    expect(validateVideoEmbedUrl('https://vimeo.com/12345678')).toBe(true);
    expect(validateVideoEmbedUrl('https://evil.com/video.mp4')).toContain('YouTube');
  });
});

describe('Track Endpoint & Phone Normalization (Checklist E7)', () => {
  it('normalizes Vietnamese phone numbers consistently', () => {
    expect(normalizePhoneNumber('+84 912 345 678')).toBe('0912345678');
    expect(normalizePhoneNumber('0912-345-678')).toBe('0912345678');
  });

  it('returns identical generic 404 when email/phone does not match', async () => {
    const findMock = vi.fn().mockResolvedValue({
      docs: [
        {
          id: 1,
          trackingCode: 'OCOP-20261113-TEST',
          senderEmail: 'real@example.com',
          senderPhone: '0912345678',
          status: 'REJECTED',
          rejectionNote: 'Ghi chú nội bộ mật',
        },
      ],
    });

    const reqWrongEmail = {
      url: 'http://localhost/api/public/submissions/track?code=OCOP-20261113-TEST&email=wrong@example.com',
      headers: new Headers({ 'x-forwarded-for': '10.0.0.1' }),
      payload: { find: findMock },
    };

    const resWrong = await trackEndpoint.handler(reqWrongEmail as never);
    expect(resWrong.status).toBe(404);

    const reqRightPhone = {
      url: 'http://localhost/api/public/submissions/track?code=OCOP-20261113-TEST&phone=+84912345678',
      headers: new Headers({ 'x-forwarded-for': '10.0.0.1' }),
      payload: { find: findMock },
    };

    const resRight = await trackEndpoint.handler(reqRightPhone as never);
    expect(resRight.status).toBe(200);
    const body = (await resRight.json()) as Record<string, unknown>;
    expect(body).toEqual({
      status: 'REJECTED',
      message: 'Chưa được chấp nhận',
    });
    expect(body.rejectionNote).toBeUndefined();
  });
});
