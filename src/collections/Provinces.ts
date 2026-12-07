import type { CollectionConfig } from 'payload';
import { isAdmin, noDelete } from '../access';
import { createEnsureSlugHook } from '../hooks/ensureSlug';
import { formatProvinceShortName } from '../lib/province-utils';

export const Provinces: CollectionConfig = {
  slug: 'provinces',
  labels: {
    singular: 'Tỉnh / Thành phố',
    plural: 'Danh sách 34 Tỉnh / Thành phố',
  },
  admin: {
    group: 'Cài đặt hệ thống',
    useAsTitle: 'name',
    defaultColumns: ['name', 'code', 'region', 'sortOrder'],
  },
  access: {
    read: () => true,
    create: isAdmin,
    update: isAdmin,
    delete: noDelete,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && typeof data.name === 'string') {
          data.name = formatProvinceShortName(data.name);
        }
        return data;
      },
      createEnsureSlugHook('name'),
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Tên Tỉnh / Thành phố',
      localized: true,
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Đường dẫn (Slug)',
      unique: true,
      index: true,
      required: true,
    },
    {
      name: 'code',
      type: 'text',
      label: 'Mã hành chính',
      unique: true,
      index: true,
      required: true,
    },
    {
      name: 'region',
      type: 'select',
      label: 'Vùng miền',
      required: true,
      index: true,
      options: [
        { label: 'Miền Bắc', value: 'BAC' },
        { label: 'Miền Trung', value: 'TRUNG' },
        { label: 'Miền Nam', value: 'NAM' },
      ],
    },
    {
      name: 'sortOrder',
      type: 'number',
      label: 'Thứ tự hiển thị',
      defaultValue: 0,
      index: true,
    },
  ],
};
