import type { CollectionConfig } from 'payload';
import { isEditorOrAbove, noDelete } from '../access';
import {
  submissionAfterChangeWorkflow,
  submissionBeforeValidate,
} from '../hooks/submissionWorkflow';

export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: {
    singular: 'Bài gửi / Hồ sơ',
    plural: 'Bài gửi & Hồ sơ chờ duyệt',
  },
  admin: {
    group: 'Tiếp nhận từ bạn đọc',
    useAsTitle: 'trackingCode',
    defaultColumns: ['trackingCode', 'title', 'type', 'status', 'province', 'createdAt'],
    listSearchableFields: ['trackingCode', 'senderEmail', 'senderPhone', 'submitterIp', 'title'],
    hidden: ({ user }) => user?.role === 'contributor',
  },
  access: {
    read: isEditorOrAbove,
    create: () => false, // Only created via POST /api/public/submissions with overrideAccess
    update: isEditorOrAbove,
    delete: noDelete, // Only deleted by purgeRejectedSubmissions job with overrideAccess
  },
  hooks: {
    beforeValidate: [submissionBeforeValidate],
    afterChange: [submissionAfterChangeWorkflow],
  },
  fields: [
    // Identification & Categorization
    {
      type: 'row',
      fields: [
        {
          name: 'trackingCode',
          type: 'text',
          label: 'Mã tra cứu hồ sơ (Tracking Code)',
          unique: true,
          index: true,
          required: true,
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'status',
          type: 'select',
          label: 'Trạng thái xử lý',
          required: true,
          index: true,
          defaultValue: 'PENDING',
          options: [
            { label: 'Chờ tiếp nhận', value: 'PENDING' },
            { label: 'Đang biên tập / thẩm định', value: 'IN_REVIEW' },
            { label: 'Đã duyệt — Tự tạo bản nháp lên mục đích', value: 'APPROVED' },
            { label: 'Từ chối tiếp nhận', value: 'REJECTED' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Loại thông tin gửi',
          required: true,
          index: true,
          defaultValue: 'ARTICLE',
          admin: {
            readOnly: true,
          },
          options: [
            { label: 'Bài viết / Câu chuyện cộng tác', value: 'ARTICLE' },
            { label: 'Hồ sơ Sản phẩm / Chủ thể OCOP', value: 'OCOP_PROFILE' },
            { label: 'Liên hệ truyền thông / Quảng cáo', value: 'ADVERTISEMENT' },
            { label: 'Góp ý / Phản hồi bạn đọc', value: 'FEEDBACK' },
          ],
        },
        {
          name: 'targetCollection',
          type: 'select',
          label: 'Khi duyệt sẽ tạo nháp ở mục nào trên CMS?',
          options: [
            { label: 'Tin tức, Câu chuyện & Hội nhập', value: 'articles' },
            { label: 'Sự kiện (Xúc tiến thương mại)', value: 'events' },
            { label: 'Sản phẩm OCOP', value: 'products' },
            { label: 'Chủ thể OCOP', value: 'producers' },
            { label: 'Điểm đến du lịch (Sinh thái & Làng nghề)', value: 'destinations' },
          ],
          admin: {
            condition: (data) => data?.type === 'ARTICLE' || data?.type === 'OCOP_PROFILE',
          },
        },
        {
          name: 'targetKind',
          type: 'select',
          label: 'Đăng lên mục chính nào trên Web?',
          options: [
            { label: 'Tin tức & Sự kiện', value: 'NEWS' },
            { label: 'Câu chuyện OCOP', value: 'STORY' },
            { label: 'OCOP Hội nhập', value: 'INTEGRATION' },
          ],
          admin: {
            condition: (data) => data?.targetCollection === 'articles',
          },
        },
      ],
    },
    {
      name: 'province',
      type: 'relationship',
      relationTo: 'provinces',
      label: 'Tỉnh / Thành phố liên quan',
      index: true,
    },
    // Submitter Info (Read-Only in Admin)
    {
      type: 'collapsible',
      label: 'Thông tin người gửi (Chỉ đọc)',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'senderName',
              type: 'text',
              label: 'Họ và tên người gửi',
              required: true,
              admin: {
                readOnly: true,
              },
            },
            {
              name: 'senderOrganization',
              type: 'text',
              label: 'Đơn vị / Hợp tác xã / Doanh nghiệp',
              admin: {
                readOnly: true,
              },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'senderPhone',
              type: 'text',
              label: 'Số điện thoại liên hệ',
              required: true,
              index: true,
              admin: {
                readOnly: true,
              },
            },
            {
              name: 'senderEmail',
              type: 'email',
              label: 'Địa chỉ Email',
              required: true,
              index: true,
              admin: {
                readOnly: true,
              },
            },
          ],
        },
      ],
    },
    // Submitted Content (Read-Only in Admin)
    {
      name: 'title',
      type: 'text',
      label: 'Tiêu đề bài gửi / Hồ sơ',
      maxLength: 350,
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      label: 'Tóm tắt nội dung',
      maxLength: 1000,
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'contentText',
      type: 'textarea',
      label: 'Nội dung chi tiết (Văn bản thuần)',
      maxLength: 20000,
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'attachments',
      type: 'relationship',
      relationTo: 'submission-files',
      hasMany: true,
      maxRows: 5,
      label: 'Tệp đính kèm (Tối đa 5 tệp, tải qua /api/submission-files/:id/download)',
      admin: {
        readOnly: true,
      },
    },
    // Editorial Workflow & Decision
    {
      name: 'assignedTo',
      type: 'relationship',
      relationTo: 'users',
      label: 'Biên tập viên phụ trách',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'editorialNotes',
      type: 'textarea',
      label: 'Ghi chú biên tập nội bộ (Không hiển thị cho người gửi)',
    },
    // Rejection Fields
    {
      name: 'rejectionCategory',
      type: 'select',
      label: 'Lý do từ chối (Bắt buộc khi chọn Từ chối)',
      options: [
        { label: 'Quảng cáo / Spam (SPAM_AD)', value: 'SPAM_AD' },
        { label: 'Thông tin chưa kiểm chứng (UNVERIFIED_CLAIM)', value: 'UNVERIFIED_CLAIM' },
        { label: 'Vi phạm quy định / chính sách (POLICY_VIOLATION)', value: 'POLICY_VIOLATION' },
        { label: 'Nội dung trùng lặp (DUPLICATE)', value: 'DUPLICATE' },
        { label: 'Chất lượng nội dung chưa đạt (LOW_QUALITY)', value: 'LOW_QUALITY' },
        { label: 'Lý do khác (OTHER)', value: 'OTHER' },
      ],
      admin: {
        condition: (data) => data?.status === 'REJECTED',
      },
    },
    {
      name: 'rejectionNote',
      type: 'textarea',
      label: 'Chi tiết lý do từ chối (Lưu nội bộ)',
      admin: {
        condition: (data) => data?.status === 'REJECTED',
      },
    },
    {
      type: 'row',
      admin: {
        condition: (data) => data?.status === 'REJECTED',
      },
      fields: [
        {
          name: 'retentionMonths',
          type: 'number',
          label: 'Thời hạn lưu kho từ chối (3–6 tháng)',
          defaultValue: 6,
          min: 3,
          max: 6,
        },
        {
          name: 'purgeAt',
          type: 'date',
          label: 'Thời điểm tự động xóa vĩnh viễn (Purge At)',
          index: true,
          admin: {
            readOnly: true,
          },
        },
      ],
    },
    // Conversion & Review Metadata
    {
      name: 'convertedTo',
      type: 'relationship',
      relationTo: ['articles', 'events', 'products', 'producers', 'destinations'],
      label: 'Bản nháp đã khởi tạo',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'convertedAt',
      type: 'date',
      label: 'Thời điểm tạo bản nháp',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'reviewedBy',
      type: 'relationship',
      relationTo: 'users',
      label: 'Người duyệt / xử lý',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'reviewedAt',
      type: 'date',
      label: 'Thời điểm duyệt / từ chối',
      index: true,
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    // Traceability & Consent (Read-Only)
    {
      type: 'collapsible',
      label: 'Dữ liệu truy vết & Đồng ý dữ liệu cá nhân (Chỉ đọc)',
      admin: {
        position: 'sidebar',
      },
      fields: [
        {
          name: 'consentAt',
          type: 'date',
          label: 'Thời điểm đồng ý chính sách dữ liệu',
          required: true,
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'consentVersion',
          type: 'text',
          label: 'Phiên bản chính sách đồng ý',
          required: true,
          defaultValue: '2026-12-v1',
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'submitterIp',
          type: 'text',
          label: 'Địa chỉ IP người gửi',
          index: true,
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'submitterUserAgent',
          type: 'text',
          label: 'Trình duyệt (User-Agent ≤ 300 ký tự)',
          maxLength: 300,
          admin: {
            readOnly: true,
          },
        },
      ],
    },
  ],
};
