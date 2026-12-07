import type { Field } from 'payload';

export interface CommonContentFieldOptions {
  /** Whether coverImage is included (default: true) */
  includeCoverImage?: boolean;
  /** Whether coverImage is required on publish (default: true) */
  requireCoverImage?: boolean;
  /** Hide coverImage field in Admin UI when auto-synced from another field (default: false) */
  hideCoverImageInAdmin?: boolean;
  /** Whether province is required on publish (default: false) */
  requireProvince?: boolean;
  /** Custom description for excerpt */
  excerptDescription?: string;
  /** Whether sourceSubmission relationship is included (default: true) */
  includeSourceSubmission?: boolean;
}

export function commonContentFields(options: CommonContentFieldOptions = {}): Field[] {
  const {
    includeCoverImage = true,
    requireCoverImage = true,
    hideCoverImageInAdmin = false,
    requireProvince = false,
    excerptDescription = 'Viết 1 - 2 câu tóm tắt ngắn gọn nội dung chính (tối đa 300 ký tự).',
    includeSourceSubmission = true,
  } = options;

  const fields: Field[] = [
    {
      name: 'title',
      type: 'text',
      label: 'Tiêu đề chính (Bắt buộc)',
      localized: true,
      required: true,
      admin: {
        placeholder: 'Nhập tiêu đề hiển thị trên Website...',
      },
    },
    {
      name: 'province',
      type: 'relationship',
      relationTo: 'provinces',
      label: 'Thuộc Tỉnh / Thành phố (34 Tỉnh/Thành)',
      index: true,
      required: requireProvince,
      admin: {
        position: 'sidebar',
        description: 'Chọn Tỉnh/Thành phố liên quan đến nội dung này.',
      },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      label: 'Đánh dấu Nổi bật / Tiêu điểm trên Trang chủ',
      defaultValue: false,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Tích vào ô này nếu muốn ưu tiên đưa lên vị trí lớn ngoài Trang chủ.',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Ngày giờ đăng bài',
      index: true,
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: 'dd/MM/yyyy HH:mm',
        },
        description:
          'Bỏ trống hệ thống sẽ tự lấy ngày giờ hiện tại khi xuất bản. Nếu muốn hẹn giờ đăng, hãy chọn thời gian ở tương lai (hoặc dùng tính năng Lên lịch xuất bản).',
      },
    },
    {
      name: 'isArchived',
      type: 'checkbox',
      label: 'Tạm ẩn bài này khỏi trang Web (Lưu trữ)',
      defaultValue: false,
      index: true,
      admin: {
        position: 'sidebar',
        description:
          'Tích vào ô này rồi bấm nút Xuất bản ở góc trên bên phải khi muốn gỡ tạm nội dung khỏi Website mà không xóa.',
      },
    },
  ];

  if (includeCoverImage) {
    fields.push({
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Ảnh đại diện chính (Chọn ảnh có sẵn hoặc tải ảnh mới từ máy tính)',
      required: requireCoverImage,
      ...(hideCoverImageInAdmin
        ? {
            admin: {
              hidden: true,
            },
          }
        : {}),
    });
  }

  fields.push({
    name: 'excerpt',
    type: 'textarea',
    label: 'Mô tả ngắn / Tóm tắt (Hiện ngay dưới tiêu đề ngoài Web)',
    localized: true,
    maxLength: 300,
    admin: {
      description: excerptDescription,
    },
  });

  const advancedFields: Field[] = [
    {
      name: 'slug',
      type: 'text',
      label: 'Đường dẫn tự động (Slug — Hệ thống tự tạo từ tiêu đề, không cần nhập)',
      unique: true,
      index: true,
      admin: {
        description: 'Để trống hệ thống sẽ tự động tạo đường dẫn tiếng Việt không dấu chuẩn xác.',
      },
    },
    {
      name: 'seo',
      type: 'group',
      label: 'Tối ưu công cụ tìm kiếm (SEO — Không bắt buộc)',
      admin: {
        description: 'Nếu để trống, hệ thống tự động lấy Tiêu đề, Mô tả ngắn và Ảnh đại diện.',
      },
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
          label: 'Ảnh chia sẻ mạng xã hội (OG Image)',
        },
      ],
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      label: 'Người tạo',
      index: true,
      admin: {
        readOnly: true,
      },
    },
  ];

  if (includeSourceSubmission) {
    advancedFields.push({
      name: 'sourceSubmission',
      type: 'relationship',
      relationTo: 'submissions',
      label: 'Hồ sơ / Bài gửi gốc',
      admin: {
        readOnly: true,
      },
    });
  }

  fields.push({
    type: 'collapsible',
    label: 'Cài đặt kỹ thuật & SEO (Không bắt buộc)',
    admin: {
      position: 'sidebar',
      initCollapsed: true,
    },
    fields: advancedFields,
  });

  return fields;
}
