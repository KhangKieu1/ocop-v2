/**
 * Normalize Vietnamese text for search indexing and matching:
 * - NFD decomposition
 * - Remove diacritical marks
 * - Replace đ/Đ with d/D
 * - Convert to lower case
 * - Collapse whitespace
 */
export function normalize(text: string): string {
  if (!text) return "";
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Generate URL-friendly slug from Vietnamese text
 */
export function slugify(text: string): string {
  if (!text) return "";
  return normalize(text)
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export default normalize;
