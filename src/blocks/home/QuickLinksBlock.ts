import type { Block } from 'payload';
import { validateSafeHref } from '../../lib/validators';

export const QuickLinksBlock: Block = {
  slug: 'quickLinks',
  labels: {
    singular: 'Khối Lối tắt khám phá nhanh (Quick Links)',
    plural: 'Khối Lối tắt khám phá nhanh (Quick Links)',
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Danh sách lối tắt',
      minRows: 1,
      maxRows: 8,
      required: true,
      labels: {
        singular: 'Lối tắt',
        plural: 'Các lối tắt',
      },
      fields: [
        {
          name: 'icon',
          type: 'select',
          label: 'Biểu tượng (Material Symbol)',
          required: true,
          defaultValue: 'inventory_2',
          options: [
            { label: 'Sản phẩm (inventory_2)', value: 'inventory_2' },
            { label: 'Câu chuyện / Sách (auto_stories)', value: 'auto_stories' },
            { label: 'Bản đồ / Điểm đến (explore)', value: 'explore' },
            { label: 'Làng nghề (handyman)', value: 'handyman' },
            { label: 'Tin tức / Chính sách (newspaper)', value: 'newspaper' },
            { label: 'Hội nhập quốc tế (public)', value: 'public' },
            { label: 'Chủ thể OCOP (groups)', value: 'groups' },
            { label: 'Gửi hồ sơ (upload_file)', value: 'upload_file' },
          ],
        },
        {
          name: 'label',
          type: 'text',
          label: 'Tiêu đề lối tắt',
          localized: true,
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          label: 'Mô tả ngắn',
          localized: true,
        },
        {
          name: 'href',
          type: 'text',
          label: 'Đường dẫn (Href)',
          required: true,
          validate: (val: string | null | undefined) =>
            validateSafeHref(val, { required: true, allowMailto: false }),
        },
      ],
    },
  ],
};
