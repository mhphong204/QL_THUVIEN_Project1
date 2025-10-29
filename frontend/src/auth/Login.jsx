import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
     
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Sai tài khoản hoặc mật khẩu!");
        return;
      }

      // ✅ Lưu user vào localStorage
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("role", data.user.role);

      // ✅ Gọi callback onLogin
      if (onLogin) onLogin(data.user);

      // ✅ Chuyển hướng theo VaiTro
      const role = data.user.role;
      if (role === "QuanLy") navigate("/admin");
      else if (role === "ThuThu") navigate("/staff");
      else navigate("/user"); // DocGia hoặc mặc định
    } catch (err) {
      alert("Không thể kết nối đến server!");
      console.error("❌ Lỗi đăng nhập:", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>ĐĂNG NHẬP TÀI KHOẢN</h2>
      <form onSubmit={handleLogin} className="box">
        <div>
          <label>Tài Khoản</label>
          <br />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            required
          />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Mật Khẩu</label>
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
        </div>

        <div style={{ marginTop: 12 }}>
          <button type="submit">Đăng Nhập</button>
          <a href="/register" style={{ marginLeft: 10 }}>Đăng ký</a>
        </div>

        <div style={{ marginTop: 10 }}>
          <a href="/about">Trang Chủ</a>
        </div>
      </form>
    </div>
  );
}

export default Login;
