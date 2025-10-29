import React from "react";

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <ul>
        <li>
          <Link to="about">🏠 Trang chủ</Link>
        </li>
        <li>
          <Link to="books">📚 Danh sách Cuốn sách</Link>
        </li>
        <li>
          <Link to ="borrowers">👥 Quản lý tài khoản đọc giả </Link>
        </li>
        <li>
          <Link to ="#">👥 Quản lý mượn trả </Link>
        </li>
        <li>
          <Link to ="#">Quản lý Tài Liệu </Link>
        </li>
        <li>
          <Link to ="stats">📈 Thống kê</Link>
        </li>
        <li><Link to ="profile">⚙️ Cài đặt</Link></li>
      </ul>
    </aside>
  );
}

export default Sidebar;
