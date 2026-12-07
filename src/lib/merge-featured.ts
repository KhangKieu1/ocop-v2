/**
 * Hợp nhất danh sách mục được ghim thủ công trong CMS với dữ liệu tự động lấy từ CMS,
 * ưu tiên các mục nổi bật (isFeatured), loại trùng lặp và chỉ dùng fallback khi chưa có dữ liệu.
 */
export function mergeFeaturedItems<
  T extends { id?: string | number; slug?: string; isFeatured?: boolean | null },
>(pinned: T[], fetched: T[], fallback: T[], limit: number): T[] {
  const result: T[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: T) => {
    const idKey = item.id ? `id:${item.id}` : "";
    const slugKey = item.slug ? `slug:${item.slug}` : "";
    if (
      (!idKey && !slugKey) ||
      (idKey && seen.has(idKey)) ||
      (slugKey && seen.has(slugKey))
    ) {
      return;
    }
    if (idKey) seen.add(idKey);
    if (slugKey) seen.add(slugKey);
    result.push(item);
  };

  pinned.forEach(pushUnique);

  const featuredFromCms = fetched.filter((item) => Boolean(item.isFeatured));
  const restFromCms = fetched.filter((item) => !item.isFeatured);

  featuredFromCms.forEach(pushUnique);
  restFromCms.forEach(pushUnique);

  if (result.length < limit) {
    fallback.forEach(pushUnique);
  }

  return result.slice(0, limit);
}
