import type { CollectionBeforeChangeHook } from 'payload';

export const setPublishedAt: CollectionBeforeChangeHook = ({
  data,
  originalDoc,
}) => {
  if (!data) return data;

  const isPublishing = data._status === 'published';
  const wasPublished = originalDoc?._status === 'published';
  const now = Date.now();
  const rawDate = data.publishedAt ?? originalDoc?.publishedAt;
  const parsedTime = typeof rawDate === 'string' ? Date.parse(rawDate) : NaN;
  const isFutureDate = Number.isFinite(parsedTime) && parsedTime > now + 60_000;

  if (isPublishing) {
    if (!rawDate) {
      data.publishedAt = new Date(now).toISOString();
    } else if (!wasPublished && !isFutureDate) {
      // Khi bài chuyển từ nháp/hẹn giờ sang xuất bản thực tế, cập nhật lại đúng giờ đăng hiện tại
      data.publishedAt = new Date(now).toISOString();
    }
  }

  return data;
};
