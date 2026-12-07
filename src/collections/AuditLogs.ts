import type { CollectionConfig } from 'payload';
import { isAdmin, noDelete } from '../access';

export const AuditLogs: CollectionConfig = {
  slug: 'audit-logs',
  labels: {
    singular: 'Lịch sử thao tác',
    plural: 'Lịch sử thao tác hệ thống',
  },
  admin: {
    group: 'Cài đặt hệ thống',
    useAsTitle: 'summary',
    defaultColumns: ['action', 'collection', 'docId', 'actor', 'createdAt'],
    hidden: true,
  },
  access: {
    read: isAdmin,
    create: () => false,
    update: () => false,
    delete: noDelete,
  },
  fields: [
    {
      name: 'actor',
      type: 'relationship',
      relationTo: 'users',
      label: 'Người thực hiện',
      index: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'action',
      type: 'select',
      label: 'Hành động',
      required: true,
      index: true,
      admin: {
        readOnly: true,
      },
      options: [
        { label: 'Tạo mới (CREATE)', value: 'CREATE' },
        { label: 'Cập nhật (UPDATE)', value: 'UPDATE' },
        { label: 'Xuất bản (PUBLISH)', value: 'PUBLISH' },
        { label: 'Gỡ xuất bản (UNPUBLISH)', value: 'UNPUBLISH' },
        { label: 'Duyệt bài gửi (APPROVE)', value: 'APPROVE' },
        { label: 'Từ chối bài gửi (REJECT)', value: 'REJECT' },
        { label: 'Tải tệp đính kèm (DOWNLOAD_ATTACHMENT)', value: 'DOWNLOAD_ATTACHMENT' },
        { label: 'Đăng nhập (LOGIN)', value: 'LOGIN' },
        { label: 'Dọn kho từ chối (PURGE)', value: 'PURGE' },
      ],
    },
    {
      name: 'collection',
      type: 'text',
      label: 'Phân hệ (Collection)',
      index: true,
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'docId',
      type: 'text',
      label: 'Mã bản ghi (Doc ID)',
      index: true,
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'summary',
      type: 'text',
      label: 'Tóm tắt thao tác',
      maxLength: 300,
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'ip',
      type: 'text',
      label: 'Địa chỉ IP nội bộ',
      admin: {
        readOnly: true,
      },
    },
  ],
};
