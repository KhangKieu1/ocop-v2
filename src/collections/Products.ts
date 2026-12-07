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

export const Products: CollectionConfig = {
  slug: 'products',
  labels: {
    singular: 'Sản phẩm OCOP',
    plural: 'Sản phẩm OCOP',
  },
  admin: {
    group: 'Nội dung trên Web',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'stars', 'producer', 'province', '_status'],
    preview: createAdminPreviewUrl('products'),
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
      async ({ data, originalDoc, req }) => {
        if (!data) return data;

        // Tự động đồng bộ ảnh đầu tiên trong danh sách images làm coverImage để biên tập viên chỉ cần chọn ảnh 1 chỗ
        const imagesList = Array.isArray(data.images) ? data.images : originalDoc?.images;
        if (Array.isArray(imagesList) && imagesList.length > 0) {
          const firstMedia = imagesList[0]?.media;
          if (firstMedia) {
            data.coverImage =
              typeof firstMedia === 'object' && firstMedia !== null && 'id' in firstMedia
                ? (firstMedia as { id: number | string }).id
                : firstMedia;
          }
        }
        const currentProvince = data.province ?? originalDoc?.province;
        const producerRef = data.producer ?? originalDoc?.producer;
        if (!currentProvince && producerRef) {
          const producerId =
            typeof producerRef === 'object' && producerRef !== null && 'id' in producerRef
              ? (producerRef as { id: number | string }).id
              : producerRef;
          if (producerId) {
            try {
              const producerDoc = await req.payload.findByID({
                collection: 'producers',
                id: producerId,
                depth: 0,
                req,
                overrideAccess: true,
              });
              if (producerDoc?.province) {
                data.province =
                  typeof producerDoc.province === 'object' &&
                  producerDoc.province !== null &&
                  'id' in producerDoc.province
                    ? (producerDoc.province as { id: number | string }).id
                    : producerDoc.province;
              }
            } catch {
              // Ignore if producer lookup fails during draft validation
            }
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
          Field: '@/components/admin/OcopPlacementHelper#OcopProductPlacementHelper',
        },
      },
    },
    {
      name: 'category',
      type: 'radio',
      label: 'Bước 1: Chọn 1 trong 3 Nhóm ngành hàng hiển thị trên Menu Sản phẩm OCOP (Bắt buộc)',
      required: true,
      index: true,
      defaultValue: 'NONG_SAN_THUC_PHAM',
      options: [
        { label: '1. Nông sản và thực phẩm', value: 'NONG_SAN_THUC_PHAM' },
        { label: '2. Dược liệu và sản phẩm sức khỏe', value: 'DUOC_LIEU_SUC_KHOE' },
        { label: '3. Thủ công mỹ nghệ', value: 'THU_CONG_MY_NGHE' },
      ],
      admin: {
        layout: 'horizontal',
        description:
          'Sản phẩm sẽ hiển thị đúng vào mục con tương ứng trong menu "Sản phẩm OCOP" và trang "Sản phẩm theo sao".',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'producer',
          type: 'relationship',
          relationTo: 'producers',
          label: 'Bước 2: Chọn Chủ thể sản xuất (Bắt buộc — Tỉnh/Thành sẽ tự động lấy theo Chủ thể)',
          required: true,
          index: true,
        },
        {
          name: 'stars',
          type: 'number',
          label: 'Hạng sao OCOP (Chỉ nhập số 3, 4 hoặc 5)',
          required: true,
          index: true,
          defaultValue: 4,
          min: 3,
          max: 5,
          validate: (val: number | null | undefined) => {
            if (val === undefined || val === null) return 'Hạng sao OCOP là bắt buộc.';
            if (![3, 4, 5].includes(Number(val))) {
              return 'Hạng sao OCOP chỉ chấp nhận giá trị 3, 4 hoặc 5.';
            }
            return true;
          },
        },
      ],
    },
    ...commonContentFields({
      includeCoverImage: true,
      requireCoverImage: false,
      hideCoverImageInAdmin: true,
    }),
    {
      name: 'images',
      type: 'array',
      label: 'Ảnh sản phẩm hiển thị trên Web (Bắt buộc — Ảnh đầu tiên sẽ làm Ảnh đại diện chính)',
      required: true,
      minRows: 1,
      maxRows: 8,
      labels: {
        singular: 'Ảnh sản phẩm',
        plural: 'Các ảnh sản phẩm',
      },
      fields: [
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          label: 'Chọn hình ảnh',
          required: true,
        },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Câu chuyện & Mô tả chi tiết sản phẩm',
      localized: true,
      editor: ocopLexicalEditor,
    },
    {
      name: 'isNationalTreasure',
      type: 'checkbox',
      label: 'Quốc bảo / Tinh hoa OCOP 5 Sao Quốc gia',
      defaultValue: false,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      type: 'collapsible',
      label:
        'Thông tin bổ sung: Mã chứng nhận, Năm công nhận, Thông số quy cách, Tọa độ GIS (Không bắt buộc — Bấm để mở)',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'productCode',
              type: 'text',
              label: 'Mã chứng nhận sản phẩm OCOP',
              unique: true,
              index: true,
            },
            {
              name: 'certificationYear',
              type: 'number',
              label: 'Năm công nhận sao',
              min: 2018,
              max: 2100,
            },
            {
              name: 'ctaType',
              type: 'select',
              label: 'Loại nút hành động (CTA)',
              defaultValue: 'origin',
              options: [
                { label: 'Xem nguồn gốc & vùng nguyên liệu (origin)', value: 'origin' },
                { label: 'Liên hệ Chủ thể OCOP (contact)', value: 'contact' },
              ],
            },
          ],
        },
        {
          name: 'specs',
          type: 'array',
          label: 'Thông số & Đặc tính sản phẩm (Vùng nguyên liệu, Quy cách đóng gói...)',
          labels: {
            singular: 'Thông số',
            plural: 'Các thông số',
          },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  label: 'Tên thông số (VD: Vùng nguyên liệu, Quy cách)',
                  localized: true,
                  required: true,
                },
                {
                  name: 'value',
                  type: 'text',
                  label: 'Giá trị (VD: Tân Cương, Thái Nguyên)',
                  localized: true,
                  required: true,
                },
              ],
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'latitude',
              type: 'number',
              label: 'Vĩ độ trên Bản đồ GIS (Latitude - Tùy chọn)',
              min: -90,
              max: 90,
            },
            {
              name: 'longitude',
              type: 'number',
              label: 'Kinh độ trên Bản đồ GIS (Longitude - Tùy chọn)',
              min: -180,
              max: 180,
            },
          ],
        },
      ],
    },
  ],
};
