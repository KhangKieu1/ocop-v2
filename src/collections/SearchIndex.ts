import type { CollectionConfig } from 'payload';

export const SearchIndex: CollectionConfig = {
  slug: 'search-index',
  labels: {
    singular: 'Chỉ mục tìm kiếm',
    plural: 'Chỉ mục tìm kiếm (Search Index)',
  },
  admin: {
    group: 'Cài đặt hệ thống',
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'refCollection', 'path', 'publishedAt'],
    hidden: ({ user }) => user?.role !== 'admin',
  },
  access: {
    // Public search goes exclusively through /api/public/search; direct REST access is blocked
    read: () => false,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      label: 'Loại nội dung',
      required: true,
      index: true,
      options: [
        { label: 'Bài viết (ARTICLE)', value: 'ARTICLE' },
        { label: 'Sản phẩm OCOP (PRODUCT)', value: 'PRODUCT' },
        { label: 'Chủ thể OCOP (PRODUCER)', value: 'PRODUCER' },
        { label: 'Sự kiện (EVENT)', value: 'EVENT' },
        { label: 'Văn bản chính sách (LEGAL)', value: 'LEGAL' },
        { label: 'Điểm đến / Làng nghề / Sinh thái (DESTINATION)', value: 'DESTINATION' },
      ],
    },
    {
      name: 'refCollection',
      type: 'text',
      label: 'Collection gốc',
      required: true,
      index: true,
    },
    {
      name: 'refId',
      type: 'text',
      label: 'ID bản ghi gốc',
      required: true,
      index: true,
    },
    {
      name: 'title',
      type: 'text',
      label: 'Tiêu đề hiển thị',
      required: true,
    },
    {
      name: 'titleNorm',
      type: 'text',
      label: 'Tiêu đề chuẩn hóa không dấu',
      required: true,
      index: true,
    },
    {
      name: 'excerpt',
      type: 'textarea',
      label: 'Tóm tắt hiển thị',
    },
    {
      name: 'excerptNorm',
      type: 'textarea',
      label: 'Tóm tắt chuẩn hóa không dấu',
    },
    {
      name: 'bodyNorm',
      type: 'textarea',
      label: 'Nội dung chuẩn hóa không dấu (Tối đa 5.000 ký tự)',
      maxLength: 5000,
      index: true,
    },
    {
      name: 'path',
      type: 'text',
      label: 'Đường dẫn công khai',
      required: true,
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Ảnh đại diện',
    },
    {
      name: 'provinceId',
      type: 'text',
      label: 'ID Tỉnh / Thành phố',
      index: true,
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Thời điểm xuất bản',
      index: true,
    },
  ],
};
