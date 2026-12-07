import React from 'react';

/**
 * Logo thương hiệu OCOP Việt Nam hiển thị ở trang Đăng nhập CMS.
 */
export function OcopAdminLogo() {
  return (
    <div className="ocop-admin-login-brand">
      <div className="ocop-admin-login-brand__badge">
        <span>CỔNG QUẢN TRỊ TÒA SOẠN</span>
      </div>

      <div className="ocop-admin-login-brand__wordmark">
        <span className="ocop-admin-login-brand__letters">
          <span style={{ color: '#8B4528' }}>O</span>
          <span style={{ color: '#136F41' }}>C</span>
          <span style={{ color: '#165EA8' }}>O</span>
          <span style={{ color: '#F5A623' }}>P</span>
        </span>
        <span className="ocop-admin-login-brand__country">Việt Nam</span>
      </div>

      <div className="ocop-admin-login-brand__tagline">
        <span style={{ color: '#984724' }}>ONE COMMUNE ONE PRODUCT</span>
        <span style={{ color: '#012d1d' }}>MỖI XÃ MỘT SẢN PHẨM</span>
      </div>

      <p className="ocop-admin-login-brand__subtitle">
        Hệ thống Biên tập Nội dung, Sản phẩm &amp; Dữ liệu GIS 34 Tỉnh/Thành
      </p>
    </div>
  );
}

/**
 * Biểu tượng thu gọn ở góc thanh điều hướng CMS.
 */
export function OcopAdminIcon() {
  return (
    <span className="ocop-admin-icon" aria-label="OCOP Việt Nam CMS">
      <span className="ocop-admin-icon__dot" />
      <span className="ocop-admin-icon__text">OCOP</span>
    </span>
  );
}

export default OcopAdminLogo;
