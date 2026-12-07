import { APIError, type CollectionConfig } from 'payload';
import { isAdmin, isAdminField, noDelete } from '../access';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Tài khoản',
    plural: 'Tài khoản quản trị & Biên tập',
  },
  admin: {
    group: 'Cài đặt hệ thống',
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role', 'isActive', 'updatedAt'],
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000, // 15 minutes
    tokenExpiration: 7200, // 2 hours
    cookies: {
      secure: Boolean(
        process.env.SITE_URL && process.env.SITE_URL.startsWith('https://'),
      ),
      sameSite: 'Lax',
    },
  },
  access: {
    read: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === 'admin') return true;
      return {
        id: {
          equals: req.user.id,
        },
      };
    },
    create: isAdmin,
    update: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === 'admin') return true;
      return {
        id: {
          equals: req.user.id,
        },
      };
    },
    delete: noDelete,
  },
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (!data) return data;
        if (
          (operation === 'create' || typeof data.password === 'string') &&
          typeof data.password === 'string' &&
          data.password.length < 12
        ) {
          throw new APIError(
            'Mật khẩu phải có độ dài tối thiểu 12 ký tự.',
            400,
            undefined,
            true,
          );
        }
        return data;
      },
    ],
    beforeLogin: [
      ({ user }) => {
        if (user?.isActive === false) {
          throw new APIError(
            'Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên.',
            403,
            undefined,
            true,
          );
        }
        return user;
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Họ và tên',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      label: 'Vai trò',
      required: true,
      defaultValue: 'contributor',
      saveToJWT: true,
      access: {
        update: isAdminField,
      },
      options: [
        { label: 'Quản trị viên (Toàn quyền)', value: 'admin' },
        { label: 'Biên tập viên (Đăng & Duyệt bài)', value: 'editor' },
        { label: 'Cộng tác viên (Chỉ tạo bản nháp)', value: 'contributor' },
      ],
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'Đang hoạt động',
      defaultValue: true,
      saveToJWT: true,
      access: {
        update: isAdminField,
      },
      admin: {
        position: 'sidebar',
        description: 'Bỏ chọn để khóa tài khoản (hệ thống không xóa cứng tài khoản).',
      },
    },
    {
      name: 'mustChangePassword',
      type: 'checkbox',
      label: 'Bắt buộc đổi mật khẩu lần đầu',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
  ],
};
