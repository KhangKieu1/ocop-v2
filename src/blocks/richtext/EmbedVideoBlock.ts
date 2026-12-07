import type { Block } from 'payload';
import { validateVideoEmbedUrl } from '../../lib/validators';

export const EmbedVideoBlock: Block = {
  slug: 'embedVideo',
  labels: {
    singular: 'Video nhúng (YouTube / Vimeo)',
    plural: 'Video nhúng (YouTube / Vimeo)',
  },
  fields: [
    {
      name: 'url',
      type: 'text',
      label: 'Đường dẫn Video (YouTube / Vimeo)',
      required: true,
      validate: (val: string | null | undefined) =>
        validateVideoEmbedUrl(val, { required: true }),
      admin: {
        description: 'Chỉ chấp nhận đường dẫn https:// từ YouTube hoặc Vimeo.',
      },
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Chú thích video',
      localized: true,
    },
  ],
};
