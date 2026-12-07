import type { Block } from 'payload';
import { validateSafeHref } from '../../lib/validators';

export const HeroBlock: Block = {
  slug: 'hero',
  labels: {
    singular: 'Khối Hero đầu trang chủ',
    plural: 'Khối Hero đầu trang chủ',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Nhãn phụ phía trên (Eyebrow)',
      localized: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Tiêu đề chính (H1)',
      localized: true,
      required: true,
    },
    {
      name: 'subheading',
      type: 'textarea',
      label: 'Mô tả dẫn nhập (Subheading)',
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Hình ảnh nền / tiêu điểm Hero',
    },
    {
      name: 'primaryCta',
      type: 'group',
      label: 'Nút hành động chính (Primary CTA)',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Nhãn nút',
          localized: true,
        },
        {
          name: 'href',
          type: 'text',
          label: 'Đường dẫn (Href)',
          validate: (val: string | null | undefined) =>
            validateSafeHref(val, { required: false, allowMailto: false }),
        },
      ],
    },
    {
      name: 'secondaryCta',
      type: 'group',
      label: 'Nút hành động phụ (Secondary CTA)',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Nhãn nút',
          localized: true,
        },
        {
          name: 'href',
          type: 'text',
          label: 'Đường dẫn (Href)',
          validate: (val: string | null | undefined) =>
            validateSafeHref(val, { required: false, allowMailto: false }),
        },
      ],
    },
  ],
};
