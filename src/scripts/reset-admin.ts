import '../seed/patch-next-env';
import { getPayload } from 'payload';
import configPromise from '../payload.config';

/**
 * Đặt lại mật khẩu và mở khóa tài khoản admin CMS từ biến môi trường NEW_CMS_PASS.
 */
async function main(): Promise<void> {
  const password = process.env.NEW_CMS_PASS?.trim() || '';
  if (password.length < 12) {
    throw new Error(
      `Mật khẩu trong NEW_CMS_PASS chỉ có ${password.length} ký tự; hệ thống yêu cầu tối thiểu 12 ký tự.`,
    );
  }

  const payload = await getPayload({ config: configPromise });
  const existing = await payload.find({
    collection: 'users',
    limit: 10,
    depth: 0,
    overrideAccess: true,
  });

  const target =
    existing.docs.find((u) => u.role === 'admin') || existing.docs[0];

  if (!target) {
    const created = await payload.create({
      collection: 'users',
      data: {
        name: 'Quản trị hệ thống OCOP',
        email: 'admin@ocopvietnam.vn',
        password,
        role: 'admin',
        isActive: true,
        mustChangePassword: false,
      },
      overrideAccess: true,
    });
    console.log(`CREATED_ADMIN: ${created.email} (role=${created.role})`);
  } else {
    await payload.update({
      collection: 'users',
      id: target.id,
      data: {
        password,
        isActive: true,
        loginAttempts: 0,
        lockUntil: null,
        mustChangePassword: false,
      },
      overrideAccess: true,
    });
    console.log(`RESET_OK: ${target.email} (role=${target.role})`);
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
