import React from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 🧹 Xóa thông tin user trong localStorage
    localStorage.removeItem("user");

    // 🔄 Gọi hàm onLogout nếu được truyền từ App.jsx
    if (onLogout) onLogout();

    // 🚪 Điều hướng về trang đăng nhập
    navigate("/login", { replace: true });
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="avatar"
          className="profile-avatar"
        />

        <h3>Tài khoản của bạn</h3>

        <button className="logout-btn" onClick={handleLogout}>
          Đăng xuất
        </button>
      </div>
    </div>
  );
}

export default Profile;
