import type { Block } from 'payload';

export const FeaturedNewsBlock: Block = {
  slug: 'featuredNews',
  labels: {
    singular: 'Khối Tin tức & Sự kiện tiêu điểm',
    plural: 'Khối Tin tức & Sự kiện tiêu điểm',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Tiêu đề khối',
      localized: true,
      required: true,
      defaultValue: 'Tin tức & Sự kiện tiêu điểm',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'mode',
          type: 'select',
          label: 'Chế độ lấy bài',
          defaultValue: 'auto',
          required: true,
          options: [
            { label: 'Tự động lấy bài mới / tiêu điểm (auto)', value: 'auto' },
            { label: 'Ghim thủ công (pinned)', value: 'pinned' },
          ],
        },
        {
          name: 'limit',
          type: 'number',
          label: 'Số lượng hiển thị tối đa',
          defaultValue: 6,
          min: 1,
          max: 12,
        },
      ],
    },
    {
      name: 'pinned',
      type: 'relationship',
      relationTo: 'articles',
      hasMany: true,
      maxRows: 6,
      label: 'Danh sách bài Tin tức ghim (Tối đa 6)',
      filterOptions: {
        kind: { equals: 'NEWS' },
      },
      admin: {
        condition: (_, siblingData) => siblingData?.mode === 'pinned',
      },
    },
  ],
};

export const FeaturedProductsBlock: Block = {
  slug: 'featuredProducts',
  labels: {
    singular: 'Khối Sản phẩm OCOP tiêu điểm',
    plural: 'Khối Sản phẩm OCOP tiêu điểm',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Tiêu đề khối',
      localized: true,
      required: true,
      defaultValue: 'Sản phẩm OCOP tiêu biểu',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'mode',
          type: 'select',
          label: 'Chế độ lấy sản phẩm',
          defaultValue: 'auto',
          required: true,
          options: [
            { label: 'Tự động lấy sản phẩm tiêu điểm (auto)', value: 'auto' },
            { label: 'Ghim thủ công (pinned)', value: 'pinned' },
          ],
        },
        {
          name: 'limit',
          type: 'number',
          label: 'Số lượng hiển thị tối đa',
          defaultValue: 6,
          min: 1,
          max: 12,
        },
      ],
    },
    {
      name: 'pinned',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      maxRows: 6,
      label: 'Danh sách Sản phẩm OCOP ghim (Tối đa 6)',
      admin: {
        condition: (_, siblingData) => siblingData?.mode === 'pinned',
      },
    },
  ],
};

export const FeaturedStoriesBlock: Block = {
  slug: 'featuredStories',
  labels: {
    singular: 'Khối Câu chuyện OCOP tiêu điểm',
    plural: 'Khối Câu chuyện OCOP tiêu điểm',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Tiêu đề khối',
      localized: true,
      required: true,
      defaultValue: 'Câu chuyện OCOP & Tinh hoa bản địa',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'mode',
          type: 'select',
          label: 'Chế độ lấy bài',
          defaultValue: 'auto',
          required: true,
          options: [
            { label: 'Tự động lấy câu chuyện tiêu điểm (auto)', value: 'auto' },
            { label: 'Ghim thủ công (pinned)', value: 'pinned' },
          ],
        },
        {
          name: 'limit',
          type: 'number',
          label: 'Số lượng hiển thị tối đa',
          defaultValue: 6,
          min: 1,
          max: 12,
        },
      ],
    },
    {
      name: 'pinned',
      type: 'relationship',
      relationTo: 'articles',
      hasMany: true,
      maxRows: 6,
      label: 'Danh sách Câu chuyện OCOP ghim (Tối đa 6)',
      filterOptions: {
        kind: { equals: 'STORY' },
      },
      admin: {
        condition: (_, siblingData) => siblingData?.mode === 'pinned',
      },
    },
  ],
};

export const FeaturedDestinationsBlock: Block = {
  slug: 'featuredDestinations',
  labels: {
    singular: 'Khối Điểm đến, Làng nghề & Du lịch tiêu điểm',
    plural: 'Khối Điểm đến, Làng nghề & Du lịch tiêu điểm',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Tiêu đề khối',
      localized: true,
      required: true,
      defaultValue: 'Điểm đến, Làng nghề & Du lịch sinh thái',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'mode',
          type: 'select',
          label: 'Chế độ lấy điểm đến',
          defaultValue: 'auto',
          required: true,
          options: [
            { label: 'Tự động lấy điểm đến tiêu điểm (auto)', value: 'auto' },
            { label: 'Ghim thủ công (pinned)', value: 'pinned' },
          ],
        },
        {
          name: 'limit',
          type: 'number',
          label: 'Số lượng hiển thị tối đa',
          defaultValue: 6,
          min: 1,
          max: 12,
        },
      ],
    },
    {
      name: 'pinned',
      type: 'relationship',
      relationTo: 'destinations',
      hasMany: true,
      maxRows: 6,
      label: 'Danh sách Điểm đến ghim (Tối đa 6)',
      admin: {
        condition: (_, siblingData) => siblingData?.mode === 'pinned',
      },
    },
  ],
};
