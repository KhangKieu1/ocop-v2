import type { Block } from 'payload';

export const KpiStatsBlock: Block = {
  slug: 'kpiStats',
  labels: {
    singular: 'Khối Số liệu thống kê OCOP (KPI Stats)',
    plural: 'Khối Số liệu thống kê OCOP (KPI Stats)',
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Danh sách chỉ số thống kê',
      minRows: 1,
      maxRows: 6,
      required: true,
      labels: {
        singular: 'Chỉ số',
        plural: 'Các chỉ số',
      },
      fields: [
        {
          name: 'value',
          type: 'text',
          label: 'Con số hiển thị (VD: 14.000+)',
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          label: 'Tên chỉ số (VD: Sản phẩm OCOP 3–5 sao)',
          localized: true,
          required: true,
        },
        {
          name: 'note',
          type: 'text',
          label: 'Ghi chú bổ sung (VD: Trên 34 tỉnh/thành)',
          localized: true,
        },
      ],
    },
  ],
};
