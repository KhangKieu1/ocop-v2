import { APIError, type CollectionConfig } from 'payload';
import { contentAccess } from '../access';
import { blockContributorPublish } from '../hooks/blockContributorPublish';
import { ensureSlug } from '../hooks/ensureSlug';
import { revalidateOnChange, revalidateOnDelete } from '../hooks/revalidate';
import { setCreatedBy } from '../hooks/setCreatedBy';
import { setPublishedAt } from '../hooks/setPublishedAt';
import { slugRedirect } from '../hooks/slugRedirect';
import { syncSearchIndex } from '../hooks/syncSearchIndex';
import { writeAudit } from '../hooks/writeAudit';
import { ocopLexicalEditor } from '../lib/lexical';
import { createAdminPreviewUrl } from '../lib/preview';
import { validateSafeHref } from '../lib/validators';
import { commonContentFields } from './shared/commonContentFields';

export const Events: CollectionConfig = {
  slug: 'events',
  labels: {
    singular: 'Sự kiện',
    plural: 'Sự kiện (Xúc tiến thương mại)',
  },
  admin: {
    group: 'Nội dung trên Web',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'startAt', 'endAt', '_status'],
    preview: createAdminPreviewUrl('events'),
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
    beforeValidate: [
      ensureSlug,
      ({ data, originalDoc }) => {
        if (!data) return data;
        const startAt = data.startAt ?? originalDoc?.startAt;
        const endAt = data.endAt ?? originalDoc?.endAt;
        if (startAt && endAt) {
          const startTime = new Date(startAt).getTime();
          const endTime = new Date(endAt).getTime();
          if (!Number.isNaN(startTime) && !Number.isNaN(endTime) && endTime < startTime) {
            throw new APIError(
              'Thời gian kết thúc sự kiện phải lớn hơn hoặc bằng thời gian bắt đầu.',
              400,
              undefined,
              true,
            );
          }
        }
        return data;
      },
    ],
    beforeChange: [blockContributorPublish, setCreatedBy, setPublishedAt],
    afterChange: [slugRedirect, revalidateOnChange, syncSearchIndex, writeAudit],
    afterDelete: [revalidateOnDelete],
  },
  fields: [
    {
      name: 'placementHelper',
      type: 'ui',
      admin: {
        components: {
          Field: '@/components/admin/OcopPlacementHelper#OcopEventPlacementHelper',
        },
      },
    },
    {
      name: 'category',
      type: 'radio',
      label: 'Bước 1: Chọn Loại hình sự kiện (Bắt buộc)',
      required: true,
      index: true,
      defaultValue: 'TRADE_FAIR',
      options: [
        { label: '1. Hội chợ / Triển lãm xúc tiến thương mại', value: 'TRADE_FAIR' },
        { label: '2. Diễn đàn / Hội thảo', value: 'FORUM' },
        { label: '3. Tập huấn / Đào tạo', value: 'TRAINING' },
        { label: '4. Lễ hội văn hóa OCOP', value: 'FESTIVAL' },
        { label: '5. Sự kiện khác', value: 'OTHER' },
      ],
      admin: {
        layout: 'horizontal',
      },
    },
    ...commonContentFields({
      includeCoverImage: true,
      requireCoverImage: false,
    }),
    {
      type: 'row',
      fields: [
        {
          name: 'startAt',
          type: 'date',
          label: 'Thời gian bắt đầu',
          required: true,
          index: true,
          admin: {
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
        },
        {
          name: 'endAt',
          type: 'date',
          label: 'Thời gian kết thúc',
          required: true,
          index: true,
          admin: {
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'locationName',
          type: 'text',
          label: 'Tên địa điểm tổ chức',
        },
        {
          name: 'locationAddress',
          type: 'text',
          label: 'Địa chỉ chi tiết',
        },
      ],
    },
    {
      name: 'registrationUrl',
      type: 'text',
      label: 'Đường dẫn đăng ký tham gia',
      validate: (val: string | null | undefined) =>
        validateSafeHref(val, { required: false, allowMailto: false }),
    },
    {
      name: 'isInternational',
      type: 'checkbox',
      label: 'Sự kiện quốc tế',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'agenda',
      type: 'array',
      label: 'Chương trình sự kiện (Agenda)',
      labels: {
        singular: 'Khung giờ',
        plural: 'Các khung giờ',
      },
      fields: [
        {
          name: 'time',
          type: 'text',
          label: 'Khung thời gian (Định dạng giờ: HH:mm hoặc HH:mm - HH:mm)',
          required: true,
          admin: {
            placeholder: '08:30 - 10:00',
            description: 'Chỉ nhập giờ đúng định dạng 24 giờ, ví dụ: 08:30 hoặc 08:30 - 10:00.',
          },
          validate: (val: string | null | undefined) => {
            if (!val || !val.trim()) {
              return 'Vui lòng nhập khung thời gian (VD: 08:30 hoặc 08:30 - 10:00).';
            }
            const trimmed = val.trim();
            const match = trimmed.match(
              /^([01]?\d|2[0-3]):([0-5]\d)(?:\s*[-–—]\s*([01]?\d|2[0-3]):([0-5]\d))?$/,
            );
            if (!match) {
              return 'Khung thời gian không hợp lệ. Vui lòng chỉ nhập giờ theo định dạng HH:mm hoặc HH:mm - HH:mm (ví dụ: 08:30 hoặc 08:30 - 10:00).';
            }
            if (match[3] !== undefined && match[4] !== undefined) {
              const startMins = Number(match[1]) * 60 + Number(match[2]);
              const endMins = Number(match[3]) * 60 + Number(match[4]);
              if (endMins <= startMins) {
                return 'Giờ kết thúc phải lớn hơn giờ bắt đầu (ví dụ: 08:30 - 10:00).';
              }
            }
            return true;
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Tiêu đề phiên / hoạt động',
          localized: true,
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Mô tả chi tiết',
          localized: true,
        },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Nội dung chi tiết sự kiện',
      localized: true,
      editor: ocopLexicalEditor,
    },
  ],
};
