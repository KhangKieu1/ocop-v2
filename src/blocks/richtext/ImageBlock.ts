import type { Block } from 'payload';

export const ImageBlock: Block = {
  slug: 'image',
  labels: {
    singular: 'Hình ảnh trong bài',
    plural: 'Hình ảnh trong bài',
  },
  fields: [
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      label: 'Hình ảnh',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Chú thích ảnh',
      localized: true,
    },
    {
      name: 'credit',
      type: 'text',
      label: 'Nguồn / Tác giả ảnh',
      admin: {
        description: 'Để trống sẽ tự động lấy từ thông tin nguồn của ảnh trong thư viện Media.',
      },
    },
    {
      name: 'size',
      type: 'select',
      label: 'Kích thước hiển thị',
      defaultValue: 'inline',
      required: true,
      options: [
        { label: 'Chuẩn theo cột bài (Inline)', value: 'inline' },
        { label: 'Mở rộng (Wide)', value: 'wide' },
      ],
    },
  ],
};
