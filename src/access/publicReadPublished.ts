import type { Access, Where } from 'payload';

export const publicReadPublished: Access = ({ req }) => {
  const user = req.user;
  if (user) {
    if (user.role === 'admin' || user.role === 'editor') {
      return true;
    }
    if (user.role === 'contributor') {
      const contributorQuery: Where = {
        or: [
          { createdBy: { equals: user.id } },
          {
            and: [
              { _status: { equals: 'published' } },
              { isArchived: { not_equals: true } },
            ],
          },
        ],
      };
      return contributorQuery;
    }
  }

  const publicQuery: Where = {
    and: [
      { _status: { equals: 'published' } },
      { isArchived: { not_equals: true } },
    ],
  };
  return publicQuery;
};
