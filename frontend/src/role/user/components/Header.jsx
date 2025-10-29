import React from "react";
import { Link } from "react-router-dom";



function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">
          Nhà sách
        </div>
        <nav className="nav-menu">
          <Link to ="#">Trang Chủ</Link>
          <Link to ="home">Thể loại sách</Link>
          <Link to ="datcho">Đặt chỗ đọc trước</Link>
          <Link to ="giohang">Giỏ Hàng</Link>
          <Link to ="lichsu">Lịch Sử</Link>
          <Link to ="profile">Cài đặt</Link>
        </nav>
        <div className="search-box">
          <input type="text" placeholder="Tìm kiếm sách" />
          <button></button>
        </div>
      </div>
      <div className="header-info-banner">
        Sách ebook được sưu tầm từ Internet. Bản quyền sách thuộc về Tác giả & Nhà xuất bản. Trang Web hiện đặt quảng cáo để có kinh phí duy trì hoạt động, mong Quý Bạn đọc thông cảm ạ.
      </div>
      <button><Link to ="login">Dang Nhap</Link></button>
      <button><Link to ="dk">Dang Ky</Link></button>
    </header>
  );
}
export default Header;
