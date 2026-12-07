import type { GlobalConfig } from 'payload';
import { isEditorOrAbove } from '../access';
import { revalidateGlobalOnChange } from '../hooks/revalidate';
import { validateSafeHref } from '../lib/validators';

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Thông tin chung & Chân trang Web',
  admin: {
    group: 'Trang hiển thị trên Web',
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
      type: 'row',
      fields: [
        {
          name: 'siteName',
          type: 'text',
          label: 'Tên cổng thông tin / tạp chí',
          localized: true,
          required: true,
          defaultValue: 'Cổng Thông tin Điện tử OCOP Việt Nam',
        },
        {
          name: 'tagline',
          type: 'text',
          label: 'Khẩu hiệu (Tagline)',
          localized: true,
          defaultValue: 'Chuyên trang Tạp chí Điện tử — Tri thức Bản địa & Di sản Nông thôn',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'hotline',
          type: 'text',
          label: 'Đường dây nóng (Hotline)',
        },
        {
          name: 'contactEmail',
          type: 'email',
          label: 'Email liên hệ chính thức',
        },
      ],
    },
    {
      name: 'address',
      type: 'text',
      label: 'Địa chỉ trụ sở',
      localized: true,
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Liên kết mạng xã hội',
      labels: {
        singular: 'Mạng xã hội',
        plural: 'Các mạng xã hội',
      },
      fields: [
        {
          name: 'platform',
          type: 'select',
          label: 'Nền tảng',
          required: true,
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Zalo', value: 'zalo' },
            { label: 'TikTok', value: 'tiktok' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          label: 'Đường dẫn (https://...)',
          required: true,
          validate: (val: string | null | undefined) =>
            validateSafeHref(val, { required: true, allowMailto: false }),
        },
      ],
    },
    {
      name: 'editorialContact',
      type: 'group',
      label: 'Thông tin Ban Biên tập (Hiển thị ở trang Gửi bài & Footer)',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Tên đơn vị / Ban biên tập',
          localized: true,
        },
        {
          type: 'row',
          fields: [
            {
              name: 'email',
              type: 'email',
              label: 'Email tiếp nhận bài gửi',
            },
            {
              name: 'phone',
              type: 'text',
              label: 'Điện thoại Ban biên tập',
            },
          ],
        },
        {
          name: 'hours',
          type: 'text',
          label: 'Giờ làm việc',
          localized: true,
        },
      ],
    },
    {
      name: 'announcement',
      type: 'group',
      label: 'Thanh thông báo đầu trang (Announcement Banner)',
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Bật thanh thông báo',
          defaultValue: false,
        },
        {
          name: 'text',
          type: 'text',
          label: 'Nội dung thông báo',
          localized: true,
        },
        {
          name: 'link',
          type: 'text',
          label: 'Đường dẫn khi bấm vào thông báo',
          validate: (val: string | null | undefined) =>
            validateSafeHref(val, { required: false, allowMailto: false }),
        },
      ],
    },
    {
      name: 'adBanners',
      type: 'group',
      label: 'Quản lý Banner Quảng cáo (Phía trên, Phía dưới & 2 Bên — Chỉ dùng ảnh)',
      admin: {
        description:
          'Tải ảnh quảng cáo cho 4 vị trí cho thuê Banner trên toàn bộ Website. Chỉ cần tải ảnh, không gắn liên kết.',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Hiển thị các vị trí Banner quảng cáo trên Website',
          defaultValue: true,
        },
        {
          type: 'row',
          fields: [
            {
              name: 'topBanner',
              type: 'group',
              label: '1. Banner Ngang Phía Trên (PC: 1280×100px)',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Ảnh Banner phía trên (Máy tính)',
                },
                {
                  name: 'mobileImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Ảnh Banner phía trên cho Điện thoại (Tùy chọn — 360×80px)',
                },
                {
                  name: 'title',
                  type: 'text',
                  label: 'Ghi chú tên đơn vị thuê (Mô tả ảnh Alt)',
                },
              ],
            },
            {
              name: 'bottomBanner',
              type: 'group',
              label: '2. Banner Ngang Phía Dưới (PC: 1280×100px)',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Ảnh Banner phía dưới (Máy tính)',
                },
                {
                  name: 'mobileImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Ảnh Banner phía dưới cho Điện thoại (Tùy chọn — 360×80px)',
                },
                {
                  name: 'title',
                  type: 'text',
                  label: 'Ghi chú tên đơn vị thuê (Mô tả ảnh Alt)',
                },
              ],
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'leftBanner',
              type: 'group',
              label: '3. Banner Dọc Bên Trái (180×600px — Bám sát mép trái)',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Ảnh Banner dọc bên trái',
                },
                {
                  name: 'title',
                  type: 'text',
                  label: 'Ghi chú tên đơn vị thuê (Mô tả ảnh Alt)',
                },
              ],
            },
            {
              name: 'rightBanner',
              type: 'group',
              label: '4. Banner Dọc Bên Phải (180×600px — Bám sát mép phải)',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Ảnh Banner dọc bên phải',
                },
                {
                  name: 'title',
                  type: 'text',
                  label: 'Ghi chú tên đơn vị thuê (Mô tả ảnh Alt)',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'defaultOgImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Ảnh chia sẻ mạng xã hội mặc định (Default OG Image)',
    },
    {
      name: 'footerNote',
      type: 'textarea',
      label: 'Ghi chú bản quyền & giấy phép ở chân trang (Footer Note)',
      localized: true,
    },
  ],
};
