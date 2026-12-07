import type { GlobalConfig } from 'payload';
import { isEditorOrAbove } from '../access';
import { homeBlocks } from '../blocks/home';
import { revalidateGlobalOnChange } from '../hooks/revalidate';

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Trang chủ Website (/vi)',
  admin: {
    group: 'Trang hiển thị trên Web',
    preview: () => {
      const secret = process.env.PREVIEW_SECRET || '';
      return `/api/preview?secret=${encodeURIComponent(secret)}&path=/`;
    },
  },
  versions: {
    drafts: {
      autosave: {
        interval: 2500,
        showSaveDraftButton: true,
      },
      schedulePublish: true,
    },
    max: 50,
  },
  access: {
    read: () => true,
    update: isEditorOrAbove,
  },
  hooks: {
    afterChange: [revalidateGlobalOnChange],
  },
  fields: [
    {
      name: 'layout',
      type: 'blocks',
      label: 'Cấu trúc các khối nội dung Trang chủ',
      localized: true,
      blocks: homeBlocks,
    },
    {
      name: 'seo',
      type: 'group',
      label: 'Cấu hình SEO Trang chủ',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Tiêu đề SEO (Meta Title)',
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Mô tả SEO (Meta Description)',
          localized: true,
          maxLength: 300,
        },
        {
          name: 'ogImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Ảnh chia sẻ (OG Image)',
        },
      ],
    },
  ],
};
