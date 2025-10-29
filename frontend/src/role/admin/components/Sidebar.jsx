import React from "react";
import { Link } from "react-router-dom";
import "../styles/header.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">Chào mừng đến với trang Admin</div>

      <ul className="sidebar-menu">
        <li className="sidebar-menu-item active">
          <Link to="about">
            <i className="fas fa-tachometer-alt"></i> Dashboard
          </Link>
        </li>
        <li className="sidebar-menu-item">
          <Link to="books">
            <i className="fas fa-table"></i> 📚 Danh sách đầu sách
          </Link>
        </li>
        <li className="sidebar-menu-item">
          <Link to="borrowers">
            <i className="fas fa-table"></i> 👥 Quản lý danh sách mượn
          </Link>
        </li>
        <li className="sidebar-menu-item">
          <Link to="userlist">
            <i className="fas fa-shapes"></i> 👥 Quản lý người dùng
          </Link>
        </li>
        <li className="sidebar-menu-item">
          <Link to="stats">
            <i className="fas fa-map-marked-alt"></i> 📈 Thống kê
          </Link>
        </li>
        <li className="sidebar-menu-item">
          <Link to="profile">
            <i className="fas fa-file-alt"></i> ⚙️ Cài đặt
          </Link>
        </li>
        <li className="sidebar-menu-item">
          <Link to="#">
            <i className="fas fa-exclamation-triangle"></i> Error 404
          </Link>
        </li>
      </ul>

      <div className="upgrade-button-container">
        <button className="upgrade-button">Upgrade to Pro</button>
      </div>
    </div>
  );
}

export default Sidebar;
