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
import { createAdminPreviewUrl } from '../lib/preview';
import { commonContentFields } from './shared/commonContentFields';

export const Destinations: CollectionConfig = {
  slug: 'destinations',
  labels: {
    singular: 'Điểm đến du lịch',
    plural: 'Điểm đến du lịch (Sinh thái & Làng nghề)',
  },
  admin: {
    group: 'Nội dung trên Web',
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'province', '_status', 'publishedAt'],
    preview: createAdminPreviewUrl('destinations'),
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
          Field: '@/components/admin/OcopPlacementHelper#OcopDestinationPlacementHelper',
        },
      },
    },
    {
      name: 'kind',
      type: 'radio',
      label: 'Bước 1: Chọn 1 trong 3 mục con của Menu Điểm đến du lịch (Bắt buộc)',
      required: true,
      index: true,
      defaultValue: 'ECO_TOUR',
      options: [
        { label: '1. Du lịch sinh thái trải nghiệm OCOP', value: 'ECO_TOUR' },
        { label: '2. Làng nghề truyền thống', value: 'CRAFT_VILLAGE' },
        { label: '3. Điểm đến & Bản đồ GIS OCOP chung', value: 'DESTINATION' },
      ],
      admin: {
        layout: 'horizontal',
      },
    },
    ...commonContentFields({
      includeCoverImage: true,
      requireCoverImage: true,
    }),
    {
      name: 'content',
      type: 'richText',
      label: 'Bài giới thiệu & Ký sự chi tiết về Điểm đến / Làng nghề',
      localized: true,
      editor: ocopLexicalEditor,
    },
    {
      type: 'collapsible',
      label:
        'Thông tin bổ sung: Bộ sưu tập ảnh, Tọa độ GIS, Thông tin Làng nghề / Lịch trình Tour (Không bắt buộc — Bấm để mở)',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'gallery',
          type: 'array',
          label: 'Bộ sưu tập ảnh không gian & trải nghiệm (tối đa 12 ảnh)',
          maxRows: 12,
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
          type: 'row',
          fields: [
            {
              name: 'latitude',
              type: 'number',
              label: 'Vĩ độ trên Bản đồ GIS (Latitude)',
              min: -90,
              max: 90,
            },
            {
              name: 'longitude',
              type: 'number',
              label: 'Kinh độ trên Bản đồ GIS (Longitude)',
              min: -180,
              max: 180,
            },
          ],
        },
        // CRAFT_VILLAGE specific fields
        {
          name: 'craftGroup',
          type: 'select',
          label: 'Nhóm nghề thủ công truyền thống',
          index: true,
          options: [
            { label: 'Gốm sứ mỹ nghệ', value: 'GOM_SU' },
            { label: 'Dệt lụa, thổ cẩm & Thêu ren', value: 'DET_MAY' },
            { label: 'Mây tre đan & Cói', value: 'MAY_TRE_DAN' },
            { label: 'Điêu khắc gỗ, đá & Sơn mài', value: 'DIEU_KHAC' },
            { label: 'Đúc đồng & Kim hoàn', value: 'KIM_HOAN' },
            { label: 'Nhóm nghề truyền thống khác', value: 'KHAC' },
          ],
          admin: {
            condition: (data) => data?.kind === 'CRAFT_VILLAGE',
          },
        },
        {
          type: 'row',
          admin: {
            condition: (data) => data?.kind === 'CRAFT_VILLAGE',
          },
          fields: [
            {
              name: 'ageYears',
              type: 'number',
              label: 'Lịch sử hình thành (số năm tuổi)',
              min: 0,
            },
            {
              name: 'artisanCount',
              type: 'number',
              label: 'Số lượng nghệ nhân / hộ làm nghề',
              min: 0,
            },
          ],
        },
        {
          name: 'isNationalHeritage',
          type: 'checkbox',
          label: 'Di sản văn hóa phi vật thể quốc gia',
          defaultValue: false,
          admin: {
            condition: (data) => data?.kind === 'CRAFT_VILLAGE',
          },
        },
        // ECO_TOUR specific fields
        {
          name: 'ecosystem',
          type: 'select',
          label: 'Hệ sinh thái nông nghiệp - du lịch',
          index: true,
          options: [
            { label: 'Cao nguyên Trà & Cà phê', value: 'HIGHLAND_TEA_COFFEE' },
            { label: 'Miệt vườn Sông nước Châu thổ', value: 'RIVER_GARDEN_DELTA' },
            { label: 'Rừng Dược liệu & Sinh quyển', value: 'MEDICINAL_FOREST' },
            { label: 'Biển đảo & Làng chài Di sản', value: 'COASTAL_ISLAND' },
          ],
          admin: {
            condition: (data) => data?.kind === 'ECO_TOUR',
          },
        },
        {
          type: 'row',
          admin: {
            condition: (data) => data?.kind === 'ECO_TOUR',
          },
          fields: [
            {
              name: 'durationDays',
              type: 'number',
              label: 'Thời lượng hành trình gợi ý (số ngày)',
              min: 1,
            },
            {
              name: 'isFeaturedRoute',
              type: 'checkbox',
              label: 'Tuyến hành trình sinh thái tiêu biểu',
              defaultValue: false,
            },
          ],
        },
        {
          name: 'itinerary',
          type: 'array',
          label: 'Lịch trình trải nghiệm theo ngày',
          labels: {
            singular: 'Ngày hành trình',
            plural: 'Các ngày hành trình',
          },
          admin: {
            condition: (data) => data?.kind === 'ECO_TOUR',
          },
          fields: [
            {
              name: 'day',
              type: 'number',
              label: 'Ngày thứ',
              required: true,
              min: 1,
            },
            {
              name: 'title',
              type: 'text',
              label: 'Tiêu đề chặng / hoạt động chính',
              localized: true,
              required: true,
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Mô tả trải nghiệm trong ngày',
              localized: true,
            },
          ],
        },
      ],
    },
  ],
};
