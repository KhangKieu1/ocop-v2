import type { CollectionConfig } from 'payload';
import { isEditorOrAbove, noDelete } from '../access';
import { createEnsureSlugHook } from '../hooks/ensureSlug';

export const Tags: CollectionConfig = {
  slug: 'tags',
  labels: {
    singular: 'Từ khóa',
    plural: 'Từ khóa tìm kiếm',
  },
  admin: {
    group: 'Kho ảnh & Từ khóa',
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'updatedAt'],
    hidden: true,
  },
  access: {
    read: () => true,
    create: isEditorOrAbove,
    update: isEditorOrAbove,
    delete: noDelete,
  },
  hooks: {
    beforeValidate: [createEnsureSlugHook('name')],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Tên thẻ',
      localized: true,
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Đường dẫn (Slug)',
      unique: true,
      index: true,
    },
  ],
};
