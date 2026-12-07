import { APIError, type CollectionBeforeChangeHook } from 'payload';

export const blockContributorPublish: CollectionBeforeChangeHook = ({
  data,
  req,
  operation,
}) => {
  if (!data) return data;

  if (req.user?.role === 'contributor') {
    if (data._status === 'published') {
      throw new APIError('Bạn không có quyền xuất bản nội dung.', 403, undefined, true);
    }
    if (operation === 'create' && !data._status) {
      data._status = 'draft';
    }
  }

  return data;
};
