import type { CollectionConfig } from 'payload';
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
import { validateSafeHref } from '../lib/validators';
import { commonContentFields } from './shared/commonContentFields';

export const Producers: CollectionConfig = {
  slug: 'producers',
  labels: {
    singular: 'Chủ thể OCOP',
    plural: 'Chủ thể OCOP',
  },
  admin: {
    group: 'Nội dung trên Web',
    useAsTitle: 'title',
    defaultColumns: ['title', 'producerCode', 'entityType', 'province', '_status'],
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
    beforeValidate: [ensureSlug],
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
          Field: '@/components/admin/OcopPlacementHelper#OcopProducerPlacementHelper',
        },
      },
    },
    ...commonContentFields({
      includeCoverImage: true,
      requireCoverImage: true,
      requireProvince: true,
    }),
    {
      type: 'row',
      fields: [
        {
          name: 'producerCode',
          type: 'text',
          label: 'Mã số Chủ thể OCOP',
          unique: true,
          index: true,
        },
        {
          name: 'entityType',
          type: 'select',
          label: 'Loại hình chủ thể',
          required: true,
          index: true,
          defaultValue: 'COOPERATIVE',
          options: [
            { label: 'Hợp tác xã', value: 'COOPERATIVE' },
            { label: 'Doanh nghiệp', value: 'ENTERPRISE' },
            { label: 'Cơ sở sản xuất / Hộ kinh doanh', value: 'HOUSEHOLD' },
          ],
        },
        {
          name: 'establishedYear',
          type: 'number',
          label: 'Năm thành lập',
          min: 1800,
          max: 2100,
        },
      ],
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo / Biểu trưng chủ thể',
    },
    {
      name: 'contact',
      type: 'group',
      label: 'Thông tin liên hệ của Chủ thể',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'phone',
              type: 'text',
              label: 'Số điện thoại',
            },
            {
              name: 'email',
              type: 'email',
              label: 'Email liên hệ',
            },
          ],
        },
        {
          name: 'website',
          type: 'text',
          label: 'Website chính thức',
          validate: (val: string | null | undefined) =>
            validateSafeHref(val, { required: false, allowMailto: false }),
        },
        {
          name: 'address',
          type: 'text',
          label: 'Địa chỉ trụ sở / vùng sản xuất',
          localized: true,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'latitude',
          type: 'number',
          label: 'Vĩ độ (Latitude)',
          min: -90,
          max: 90,
        },
        {
          name: 'longitude',
          type: 'number',
          label: 'Kinh độ (Longitude)',
          min: -180,
          max: 180,
        },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Hồ sơ giới thiệu Chủ thể OCOP',
      localized: true,
      editor: ocopLexicalEditor,
    },
    {
      name: 'products',
      type: 'join',
      collection: 'products',
      on: 'producer',
      label: 'Danh sách Sản phẩm OCOP của Chủ thể',
      admin: {
        description: 'Tự động liên kết từ các sản phẩm có chọn Chủ thể này.',
      },
    },
  ],
};
