import React, { useState } from "react";
import "./Login.css";
function Register() {
  const [formData, setFormData] = useState({
    HoTen: "",
    TenDangNhap: "",
    MatKhau: "",
    Email: "",
    DienThoai: "",
    CCCD: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) setMessage("✅ " + data.message);
      else setMessage("⚠️ " + data.message);
    } catch (err) {
      console.error("❌ Lỗi:", err);
      setMessage("Không thể kết nối đến server!");
    }
  };

  return (
    <div style={{ width: "400px", margin: "auto", padding: "20px" }}>
      <h2>Đăng ký tài khoản</h2>
      <form onSubmit={handleSubmit} className="box">
        <div>
          <label>Họ tên:</label>
          <input type="text" name="HoTen" value={formData.HoTen} onChange={handleChange} required />
        </div>
        <div>
          <label>Tên đăng nhập:</label>
          <input type="text" name="TenDangNhap" value={formData.TenDangNhap} onChange={handleChange} required />
        </div>
        <div>
          <label>Mật khẩu:</label>
          <input type="password" name="MatKhau" value={formData.MatKhau} onChange={handleChange} required />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" name="Email" value={formData.Email} onChange={handleChange} />
        </div>
        <div>
          <label>Điện thoại:</label>
          <input type="text" name="DienThoai" value={formData.DienThoai} onChange={handleChange} />
        </div>
        <div>
          <label>CCCD:</label>
          <input type="text" name="CCCD" value={formData.CCCD} onChange={handleChange} />
        </div>
        <button type="submit">Đăng ký</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;
