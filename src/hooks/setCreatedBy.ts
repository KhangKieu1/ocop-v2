import type { CollectionBeforeChangeHook } from 'payload';

export const setCreatedBy: CollectionBeforeChangeHook = ({
  data,
  req,
  operation,
}) => {
  if (!data) return data;

  if (operation === 'create' && req.user?.id && !data.createdBy) {
    data.createdBy = req.user.id;
  }

  return data;
};
