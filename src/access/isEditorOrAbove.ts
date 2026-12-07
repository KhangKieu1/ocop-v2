import type { Access, FieldAccess } from 'payload';

export const isEditorOrAbove: Access = ({ req }) => {
  const role = req.user?.role;
  return role === 'admin' || role === 'editor';
};

export const isEditorOrAboveField: FieldAccess = ({ req }) => {
  const role = req.user?.role;
  return role === 'admin' || role === 'editor';
};
