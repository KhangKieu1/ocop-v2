/**
 * Chuẩn hóa tên Tỉnh / Thành phố về tên riêng ngắn gọn (bỏ tiền tố "Tỉnh", "Thành phố", "TP.")
 * Ví dụ: "Thành phố Hà Nội" -> "Hà Nội", "Tỉnh Phú Thọ" -> "Phú Thọ"
 */
export function formatProvinceShortName(name?: string | null): string {
  if (!name) return "";
  return name
    .replace(/^(Thành phố trực thuộc Trung ương|Thành phố|TP\.|TP|Tỉnh)\s+/i, "")
    .trim();
}
