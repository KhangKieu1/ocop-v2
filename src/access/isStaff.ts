import type { Access } from 'payload';

export const isStaff: Access = ({ req }) => {
  return Boolean(req.user);
};
