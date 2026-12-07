import type { Block } from 'payload';

export const PullQuoteBlock: Block = {
  slug: 'pullQuote',
  labels: {
    singular: 'Trích dẫn nổi bật (Pull Quote)',
    plural: 'Trích dẫn nổi bật (Pull Quote)',
  },
  fields: [
    {
      name: 'quote',
      type: 'textarea',
      label: 'Nội dung trích dẫn',
      localized: true,
      required: true,
    },
    {
      name: 'attribution',
      type: 'text',
      label: 'Người phát ngôn / Nguồn trích dẫn',
      localized: true,
    },
  ],
};
