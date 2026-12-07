import type { Access, CollectionConfig } from 'payload';
import { isOwnDraft } from './isOwnDraft';
import { isStaff } from './isStaff';
import { publicReadPublished } from './publicReadPublished';

export const noDelete = () => false;

/**
 * Cho phép Admin xóa bản ghi nhầm/rác; Biên tập viên xóa bản nháp (draft);
 * Cộng tác viên chỉ xóa bản nháp do chính mình tạo. Bản ghi đã xuất bản được bảo vệ khỏi xóa nhầm bởi Biên tập viên.
 */
export const canDeleteDraftOrAdmin: Access = ({ req }) => {
  const user = req.user;
  if (!user) return false;
  if (user.role === 'admin') return true;
  if (user.role === 'editor') {
    return {
      _status: {
        equals: 'draft',
      },
    };
  }
  if (user.role === 'contributor') {
    return {
      and: [
        { createdBy: { equals: user.id } },
        { _status: { equals: 'draft' } },
      ],
    };
  }
  return false;
};

export const contentAccess: NonNullable<CollectionConfig['access']> = {
  read: publicReadPublished,
  create: isStaff,
  update: isOwnDraft,
  delete: canDeleteDraftOrAdmin,
};
