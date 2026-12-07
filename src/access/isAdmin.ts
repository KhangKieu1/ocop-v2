import type { Access, FieldAccess } from 'payload';

export const isAdmin: Access = ({ req }) => {
  return req.user?.role === 'admin';
};

export const isAdminField: FieldAccess = ({ req }) => {
  return req.user?.role === 'admin';
};
