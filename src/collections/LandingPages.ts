import type { CollectionConfig } from 'payload';
import { isAdmin, isEditorOrAbove, noDelete, publicReadPublished } from '../access';
import { revalidateOnChange } from '../hooks/revalidate';
import { setPublishedAt } from '../hooks/setPublishedAt';
import { writeAudit } from '../hooks/writeAudit';
import { ocopLexicalEditor } from '../lib/lexical';
import { LANDING_PAGE_PATHS, type LandingPageKey } from '../lib/paths';
import { createAdminPreviewUrl } from '../lib/preview';

export const LANDING_PAGE_OPTIONS: Array<{ label: string; value: LandingPageKey }> = [
  { label: 'Tin tức & Sự kiện — Trang chính', value: 'news-landing' },
  { label: 'Tin tức & Sự kiện › Chính sách và cơ chế OCOP', value: 'news-policy' },
  { label: 'Tin tức & Sự kiện › Xúc tiến thương mại', value: 'news-trade' },
  { label: 'Tin tức & Sự kiện › OCOP địa phương', value: 'news-local' },
  { label: 'OCOP Hội nhập — Trang chính', value: 'integration-overview' },
  { label: 'OCOP Hội nhập › Xuất khẩu và thị trường quốc tế', value: 'integration-export' },
  { label: 'OCOP Hội nhập › Tiêu chuẩn và chứng nhận quốc tế', value: 'integration-standards' },
  { label: 'OCOP Hội nhập › Chuyển đổi số OCOP', value: 'integration-digital' },
  { label: 'Sản phẩm OCOP — Trang chính', value: 'products-landing' },
  { label: 'Sản phẩm OCOP › Nông sản và thực phẩm', value: 'products-agri' },
  { label: 'Sản phẩm OCOP › Dược liệu và sản phẩm sức khỏe', value: 'products-herbal' },
  { label: 'Sản phẩm OCOP › Thủ công mỹ nghệ', value: 'products-craft' },
  { label: 'Sản phẩm OCOP › Sản phẩm theo sao', value: 'products-stars' },
  { label: 'Chủ thể OCOP — Trang danh bạ', value: 'producers-landing' },
  { label: 'Câu chuyện OCOP — Trang chính', value: 'stories-landing' },
  { label: 'Câu chuyện OCOP › Văn hóa tinh hoa bản địa', value: 'stories-culture' },
  { label: 'Câu chuyện OCOP › Phóng sự đa phương tiện', value: 'stories-multimedia' },
  { label: 'Câu chuyện OCOP › Hành trình chủ thể OCOP', value: 'stories-journey' },
  { label: 'Điểm đến du lịch — Trang chính', value: 'destinations-landing' },
  { label: 'Điểm đến du lịch › Du lịch sinh thái trải nghiệm OCOP', value: 'destinations-eco' },
  { label: 'Điểm đến du lịch › Làng nghề truyền thống', value: 'destinations-craft' },
  { label: 'Gửi bài / Hồ sơ OCOP', value: 'submission-page' },
];

export const LandingPages: CollectionConfig = {
  slug: 'landing-pages',
  labels: {
    singular: 'Trang chuyên mục',
    plural: 'Tiêu đề các Trang chuyên mục',
  },
  admin: {
    group: 'Trang hiển thị trên Web',
    useAsTitle: 'heading',
    defaultColumns: ['key', 'heading', '_status', 'updatedAt'],
    preview: createAdminPreviewUrl('landing-pages'),
  },
  versions: {
    drafts: {
      autosave: {
        interval: 2500,
        showSaveDraftButton: true,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
  access: {
    read: ({ req }) => {
      if (req.user?.role === 'admin' || req.user?.role === 'editor') {
        return true;
      }
      return {
        _status: {
          equals: 'published',
        },
      };
    },
    create: isAdmin,
    update: isEditorOrAbove,
    delete: noDelete,
  },
  hooks: {
    beforeValidate: [
      ({ data, originalDoc, operation }) => {
        if (!data) return data;
        // Key is immutable after creation
        if (operation === 'update' && originalDoc?.key) {
          data.key = originalDoc.key;
        }
        const key = (data.key ?? originalDoc?.key) as LandingPageKey | undefined;
        if (key && key in LANDING_PAGE_PATHS) {
          data.slug = LANDING_PAGE_PATHS[key].replace(/^\//, '');
        }
        return data;
      },
    ],
    beforeChange: [setPublishedAt],
    afterChange: [revalidateOnChange, writeAudit],
  },
  fields: [
    {
      name: 'key',
      type: 'select',
      label: 'Mã định danh trang (Key)',
      unique: true,
      index: true,
      required: true,
      options: LANDING_PAGE_OPTIONS,
      admin: {
        description: 'Khóa định danh cố định của trang chuyên mục (không thể đổi sau khi tạo).',
      },
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Đường dẫn tương ứng',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Tiêu đề chính của trang (Thẻ H1)',
      localized: true,
      required: true,
    },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Đoạn dẫn nhập (Intro)',
      localized: true,
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Ảnh Hero đầu trang',
    },
    {
      name: 'pinned',
      type: 'relationship',
      relationTo: ['articles', 'products', 'destinations', 'events'],
      hasMany: true,
      maxRows: 6,
      label: 'Nội dung ghim đầu trang (Tối đa 6 bản ghi)',
    },
    {
      name: 'body',
      type: 'richText',
      label: 'Nội dung bổ sung (Tùy chọn, ví dụ: hướng dẫn gửi bài)',
      localized: true,
      editor: ocopLexicalEditor,
    },
    {
      name: 'seo',
      type: 'group',
      label: 'Cấu hình SEO',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Tiêu đề SEO',
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Mô tả SEO',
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
