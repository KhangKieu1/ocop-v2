/**
 * Shared validators for URLs, links, and embeds (Checklist A8, A9).
 */

const ALLOWED_VIDEO_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'vimeo.com',
  'www.vimeo.com',
  'player.vimeo.com',
]);

/**
 * Validates that a link href is either:
 * - An internal relative path starting with single `/` (not `//`)
 * - An `https://` URL
 * - A `mailto:` address (when allowMailto is true)
 */
export function validateSafeHref(
  value: string | null | undefined,
  options: { required?: boolean; allowMailto?: boolean } = {},
): true | string {
  const { required = false, allowMailto = true } = options;

  if (!value || !value.trim()) {
    return required ? 'Đường dẫn liên kết là bắt buộc.' : true;
  }

  const trimmed = value.trim();

  // Internal path: must start with `/` and not `//`
  if (trimmed.startsWith('/')) {
    if (trimmed.startsWith('//')) {
      return 'Đường dẫn nội bộ không hợp lệ (không được bắt đầu bằng //).';
    }
    return true;
  }

  if (allowMailto && trimmed.startsWith('mailto:')) {
    const emailPart = trimmed.slice('mailto:'.length);
    if (emailPart && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailPart)) {
      return true;
    }
    return 'Địa chỉ mailto: không hợp lệ.';
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return true;
    }
    return 'Liên kết ngoài chỉ chấp nhận giao thức bảo mật https://.';
  } catch {
    return 'Đường dẫn phải bắt đầu bằng "/", "https://" hoặc "mailto:".';
  }
}

/**
 * Validates that a video embed URL belongs to YouTube or Vimeo over HTTPS.
 */
export function validateVideoEmbedUrl(
  value: string | null | undefined,
  options: { required?: boolean } = {},
): true | string {
  const { required = false } = options;

  if (!value || !value.trim()) {
    return required ? 'URL video là bắt buộc.' : true;
  }

  try {
    const parsed = new URL(value.trim());
    if (parsed.protocol !== 'https:') {
      return 'URL video phải sử dụng giao thức https://.';
    }
    const host = parsed.hostname.toLowerCase();
    if (!ALLOWED_VIDEO_HOSTS.has(host)) {
      return 'Chỉ cho phép nhúng video từ YouTube (youtube.com, youtu.be) hoặc Vimeo (vimeo.com).';
    }
    return true;
  } catch {
    return 'URL video không hợp lệ.';
  }
}
