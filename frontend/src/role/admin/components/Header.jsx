// src/components/Admin/AdminHeaderMinimal.js

import React from "react";
import { Link } from "react-router-dom";
import "../styles/header.css";

function AdminHeader() {
  return (
    // Sử dụng sticky để header luôn hiển thị khi cuộn
    <header className="sticky top-0 z-50 bg-white shadow-lg border-b border-gray-100">
      <div className="header">
        <div className="header-right">
          <div className="search-box">
            <button type="submit">
              <i className="fas fa-search"></i>
            </button>
          </div>

          <button
            className="upgrade-button"
            style={{
              width: "auto",
              padding: "8px 15px",
              marginRight: "15px",
            }}
          >
            Upgrade to Pro
          </button>

          <div className="user-info">
            Steave
            <div className="user-avatar">S</div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;

