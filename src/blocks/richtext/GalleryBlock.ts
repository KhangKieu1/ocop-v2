import type { Block } from 'payload';

export const GalleryBlock: Block = {
  slug: 'gallery',
  labels: {
    singular: 'Bộ sưu tập ảnh (Gallery)',
    plural: 'Bộ sưu tập ảnh (Gallery)',
  },
  fields: [
    {
      name: 'images',
      type: 'array',
      label: 'Danh sách hình ảnh',
      minRows: 1,
      maxRows: 12,
      required: true,
      labels: {
        singular: 'Ảnh',
        plural: 'Các ảnh',
      },
      fields: [
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          label: 'Hình ảnh',
          required: true,
        },
      ],
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Chú thích chung cho bộ ảnh',
      localized: true,
    },
  ],
};
