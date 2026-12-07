import type { CollectionConfig } from 'payload';
import { contentAccess } from '../access';
import { blockContributorPublish } from '../hooks/blockContributorPublish';
import { createEnsureSlugHook } from '../hooks/ensureSlug';
import { revalidateOnChange, revalidateOnDelete } from '../hooks/revalidate';
import { setCreatedBy } from '../hooks/setCreatedBy';
import { setPublishedAt } from '../hooks/setPublishedAt';
import { slugRedirect } from '../hooks/slugRedirect';
import { syncSearchIndex } from '../hooks/syncSearchIndex';
import { writeAudit } from '../hooks/writeAudit';
import { createAdminPreviewUrl } from '../lib/preview';
import { commonContentFields } from './shared/commonContentFields';

export const LegalDocuments: CollectionConfig = {
  slug: 'legal-documents',
  labels: {
    singular: 'Văn bản chính sách',
    plural: 'Văn bản (Chính sách và cơ chế OCOP)',
  },
  admin: {
    group: 'Nội dung trên Web',
    useAsTitle: 'title',
    defaultColumns: ['documentNumber', 'title', 'docType', 'level', 'issuedDate', '_status'],
    preview: createAdminPreviewUrl('legal-documents'),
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
    beforeValidate: [createEnsureSlugHook('documentNumber')],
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
          Field: '@/components/admin/OcopPlacementHelper#OcopLegalPlacementHelper',
        },
      },
    },
    {
      name: 'documentNumber',
      type: 'text',
      label: 'Số / Ký hiệu văn bản (Bắt buộc — VD: 919/QĐ-TTg)',
      unique: true,
      index: true,
      required: true,
    },
    ...commonContentFields({
      includeCoverImage: false,
      requireCoverImage: false,
      excerptDescription: 'Trích yếu nội dung văn bản (tối đa 300 ký tự).',
    }),
    {
      type: 'row',
      fields: [
        {
          name: 'level',
          type: 'select',
          label: 'Cấp ban hành',
          required: true,
          index: true,
          defaultValue: 'CENTRAL',
          options: [
            { label: 'Trung ương', value: 'CENTRAL' },
            { label: 'Bộ / Ngành', value: 'MINISTERIAL' },
            { label: 'Địa phương (Tỉnh / Thành phố)', value: 'PROVINCIAL' },
          ],
        },
        {
          name: 'docType',
          type: 'select',
          label: 'Loại văn bản',
          required: true,
          index: true,
          defaultValue: 'QUYET_DINH',
          options: [
            { label: 'Luật', value: 'LUAT' },
            { label: 'Nghị định', value: 'NGHI_DINH' },
            { label: 'Thông tư', value: 'THONG_TU' },
            { label: 'Quyết định', value: 'QUYET_DINH' },
            { label: 'Kế hoạch', value: 'KE_HOACH' },
            { label: 'Văn bản khác', value: 'KHAC' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'issuedDate',
          type: 'date',
          label: 'Ngày ban hành',
          required: true,
          index: true,
        },
        {
          name: 'effectiveDate',
          type: 'date',
          label: 'Ngày có hiệu lực',
        },
      ],
    },
    {
      name: 'issuer',
      type: 'text',
      label: 'Cơ quan ban hành',
    },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      label: 'Tệp văn bản đính kèm (PDF)',
    },
  ],
};
