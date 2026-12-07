import type { CollectionConfig } from 'payload';
import { contentAccess } from '../access';
import { blockContributorPublish } from '../hooks/blockContributorPublish';
import { computeReadingTime } from '../hooks/computeReadingTime';
import { ensureSlug } from '../hooks/ensureSlug';
import { revalidateOnChange, revalidateOnDelete } from '../hooks/revalidate';
import { setCreatedBy } from '../hooks/setCreatedBy';
import { setPublishedAt } from '../hooks/setPublishedAt';
import { slugRedirect } from '../hooks/slugRedirect';
import { syncSearchIndex } from '../hooks/syncSearchIndex';
import { validateKindTopic } from '../hooks/validateKindTopic';
import { writeAudit } from '../hooks/writeAudit';
import { ocopLexicalEditor } from '../lib/lexical';
import { createAdminPreviewUrl } from '../lib/preview';
import { validateVideoEmbedUrl } from '../lib/validators';
import { commonContentFields } from './shared/commonContentFields';

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: {
    singular: 'Bài viết (Tin tức / Hội nhập / Câu chuyện)',
    plural: 'Bài viết (Tin tức / Hội nhập / Câu chuyện)',
  },
  admin: {
    group: 'Nội dung trên Web',
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'topic', '_status', 'publishedAt'],
    preview: createAdminPreviewUrl('articles'),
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
  access: contentAccess,
  hooks: {
    beforeValidate: [ensureSlug, validateKindTopic],
    beforeChange: [blockContributorPublish, setCreatedBy, setPublishedAt, computeReadingTime],
    afterChange: [slugRedirect, revalidateOnChange, syncSearchIndex, writeAudit],
    afterDelete: [revalidateOnDelete],
  },
  fields: [
    {
      name: 'placementHelper',
      type: 'ui',
      admin: {
        components: {
          Field: '@/components/admin/OcopPlacementHelper#OcopArticlePlacementHelper',
        },
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'kind',
          type: 'radio',
          label: 'Mục lớn trên Thanh Menu Website',
          required: true,
          index: true,
          defaultValue: 'NEWS',
          options: [
            { label: '1. Tin tức & Sự kiện', value: 'NEWS' },
            { label: '2. OCOP Hội nhập', value: 'INTEGRATION' },
            { label: '4. Câu chuyện OCOP', value: 'STORY' },
          ],
          admin: {
            layout: 'horizontal',
          },
        },
        {
          name: 'topic',
          type: 'radio',
          label: 'Mục con hiển thị bài viết',
          required: true,
          index: true,
          defaultValue: 'GENERAL',
          options: [
            // NEWS topics (4 mục con)
            { label: 'Tin tức chung', value: 'GENERAL' },
            { label: 'Chính sách và cơ chế OCOP', value: 'POLICY' },
            { label: 'Xúc tiến thương mại', value: 'TRADE_PROMOTION' },
            { label: 'OCOP địa phương (34 Tỉnh/Thành)', value: 'LOCAL_OCOP' },
            // INTEGRATION topics (4 mục con)
            { label: 'Tổng quan hội nhập', value: 'OVERVIEW' },
            { label: 'Xuất khẩu và thị trường quốc tế', value: 'EXPORT_MARKET' },
            { label: 'Tiêu chuẩn và chứng nhận quốc tế', value: 'STANDARDS' },
            { label: 'Chuyển đổi số OCOP', value: 'DIGITAL' },
            // STORY topics (3 mục con)
            { label: 'Văn hóa tinh hoa bản địa', value: 'CULTURE' },
            { label: 'Phóng sự đa phương tiện', value: 'REPORTAGE' },
            { label: 'Hành trình chủ thể OCOP', value: 'JOURNEY' },
          ],
          admin: {
            layout: 'horizontal',
          },
        },
      ],
    },
    {
      name: 'marketCode',
      type: 'radio',
      label: 'Chọn Thị trường xuất khẩu (Dành riêng cho mục Xuất khẩu & Thị trường quốc tế)',
      index: true,
      options: [
        { label: 'Liên minh Châu Âu (EU)', value: 'EU' },
        { label: 'Hoa Kỳ (US)', value: 'US' },
        { label: 'Nhật Bản (JAPAN)', value: 'JAPAN' },
        { label: 'Trung Quốc (CHINA)', value: 'CHINA' },
        { label: 'Thị trường Halal (HALAL)', value: 'HALAL' },
      ],
      admin: {
        layout: 'horizontal',
        condition: (data) => data?.topic === 'EXPORT_MARKET',
        description: 'Bấm chọn thị trường xuất khẩu liên quan đến bài viết này.',
      },
    },
    ...commonContentFields({
      includeCoverImage: true,
      requireCoverImage: true,
    }),
    {
      name: 'content',
      type: 'richText',
      label: 'Nội dung chi tiết bài viết (Bắt buộc)',
      localized: true,
      required: true,
      editor: ocopLexicalEditor,
    },
    {
      type: 'collapsible',
      label:
        'Thông tin bổ sung: Video YouTube, Tác giả, Nguồn trích dẫn, Sản phẩm đính kèm (Không bắt buộc — Bấm để mở)',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'videoUrl',
          type: 'text',
          label: 'Đường dẫn Video nhúng (YouTube / Vimeo)',
          validate: (val: string | null | undefined) =>
            validateVideoEmbedUrl(val, { required: false }),
          admin: {
            description:
              'Dành cho bài Phóng sự đa phương tiện hoặc bài có video đi kèm (dán link https://youtube.com/...).',
          },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'authorName',
              type: 'text',
              label: 'Bút danh / Tên tác giả hiển thị',
            },
            {
              name: 'sourceName',
              type: 'text',
              label: 'Nguồn tin / Cơ quan dẫn nguồn',
            },
          ],
        },
        {
          name: 'relatedProducts',
          type: 'relationship',
          relationTo: 'products',
          hasMany: true,
          maxRows: 4,
          label: 'Sản phẩm OCOP liên quan (tối đa 4 sản phẩm)',
          admin: {
            description: 'Hiển thị ở cuối bài viết Câu chuyện OCOP.',
          },
        },
        {
          name: 'tags',
          type: 'relationship',
          relationTo: 'tags',
          hasMany: true,
          label: 'Thẻ từ khóa (Tags)',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'isBreaking',
              type: 'checkbox',
              label: 'Đánh dấu Tin nóng đầu trang',
              defaultValue: false,
              index: true,
            },
            {
              name: 'coverStyle',
              type: 'select',
              label: 'Kiểu trình bày bìa bài viết',
              defaultValue: 'CONTAINED',
              options: [
                { label: 'Khung tiêu chuẩn (Mặc định)', value: 'CONTAINED' },
                { label: 'Tạp chí đặc biệt — Ảnh bìa tràn màn hình', value: 'FULL_BLEED' },
              ],
            },
            {
              name: 'readingMinutes',
              type: 'number',
              label: 'Thời lượng đọc (phút — Tự động tính)',
              defaultValue: 1,
              admin: {
                readOnly: true,
              },
            },
          ],
        },
      ],
    },
  ],
};
