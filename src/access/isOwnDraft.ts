import type { Access, Where } from 'payload';

export const isOwnDraft: Access = ({ req }) => {
  const user = req.user;
  if (!user) return false;
  if (user.role === 'admin' || user.role === 'editor') {
    return true;
  }
  if (user.role === 'contributor') {
    const query: Where = {
      and: [
        { createdBy: { equals: user.id } },
        { _status: { equals: 'draft' } },
      ],
    };
    return query;
  }
  return false;
};
