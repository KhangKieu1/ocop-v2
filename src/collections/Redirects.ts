import type { CollectionConfig } from 'payload';
import { isAdmin } from '../access';
import { setCreatedBy } from '../hooks/setCreatedBy';

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: {
    singular: 'Chuyển hướng đường dẫn',
    plural: 'Chuyển hướng đường dẫn cũ',
  },
  admin: {
    group: 'Cài đặt hệ thống',
    useAsTitle: 'from',
    defaultColumns: ['from', 'to', 'type', 'updatedAt'],
    hidden: true,
  },
  access: {
    read: () => true,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [setCreatedBy],
  },
  fields: [
    {
      name: 'from',
      type: 'text',
      label: 'Đường dẫn cũ (From)',
      unique: true,
      index: true,
      required: true,
      validate: (val: string | null | undefined) => {
        if (!val || !val.startsWith('/') || val.startsWith('//')) {
          return 'Đường dẫn gốc (From) phải bắt đầu bằng dấu "/" (ví dụ: /cau-chuyen-ocop/bai-cu).';
        }
        return true;
      },
    },
    {
      name: 'to',
      type: 'text',
      label: 'Đường dẫn đích (To)',
      required: true,
      validate: (val: string | null | undefined) => {
        if (!val || (!val.startsWith('/') && !val.startsWith('https://'))) {
          return 'Đường dẫn đích (To) phải bắt đầu bằng "/" hoặc "https://".';
        }
        return true;
      },
    },
    {
      name: 'type',
      type: 'select',
      label: 'Mã chuyển hướng HTTP',
      defaultValue: '301',
      required: true,
      options: [
        { label: '301 — Vĩnh viễn (Permanent)', value: '301' },
        { label: '302 — Tạm thời (Temporary)', value: '302' },
      ],
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      label: 'Người tạo',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
  ],
};
