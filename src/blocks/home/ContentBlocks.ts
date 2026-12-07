import type { Block } from 'payload';
import { ocopLexicalEditor } from '../../lib/lexical';
import { validateSafeHref } from '../../lib/validators';

export const IntegrationPillarsBlock: Block = {
  slug: 'integrationPillars',
  labels: {
    singular: 'Khối Trụ cột OCOP Hội nhập',
    plural: 'Khối Trụ cột OCOP Hội nhập',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Tiêu đề khối',
      localized: true,
      defaultValue: 'OCOP Hội nhập Quốc tế',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Danh sách trụ cột hội nhập',
      minRows: 1,
      maxRows: 6,
      required: true,
      labels: {
        singular: 'Trụ cột',
        plural: 'Các trụ cột',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Tên trụ cột',
          localized: true,
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Mô tả ngắn',
          localized: true,
        },
        {
          name: 'href',
          type: 'text',
          label: 'Đường dẫn (Href)',
          required: true,
          validate: (val: string | null | undefined) =>
            validateSafeHref(val, { required: true, allowMailto: false }),
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Ảnh minh họa trụ cột',
        },
      ],
    },
  ],
};

export const CtaBannerBlock: Block = {
  slug: 'ctaBanner',
  labels: {
    singular: 'Khối Banner Kêu gọi hành động (CTA Banner)',
    plural: 'Khối Banner Kêu gọi hành động (CTA Banner)',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Tiêu đề Banner',
      localized: true,
      required: true,
    },
    {
      name: 'text',
      type: 'textarea',
      label: 'Nội dung mô tả',
      localized: true,
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Nút hành động (CTA)',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Nhãn nút',
          localized: true,
          required: true,
        },
        {
          name: 'href',
          type: 'text',
          label: 'Đường dẫn (Href)',
          required: true,
          validate: (val: string | null | undefined) =>
            validateSafeHref(val, { required: true, allowMailto: false }),
        },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Hình ảnh Banner',
    },
  ],
};

export const RichTextHomeBlock: Block = {
  slug: 'richText',
  labels: {
    singular: 'Khối Văn bản tự do (Rich Text)',
    plural: 'Khối Văn bản tự do (Rich Text)',
  },
  fields: [
    {
      name: 'content',
      type: 'richText',
      label: 'Nội dung',
      localized: true,
      required: true,
      editor: ocopLexicalEditor,
    },
  ],
};
