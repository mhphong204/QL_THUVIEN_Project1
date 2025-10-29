import sql from "mssql";
import { getConnection } from "../config/db.js";

export async function login(req, res) {
  const { username, password } = req.body;

  try {
    const pool = await getConnection();

    // 🔒 Dùng parameter để tránh SQL Injection
    const result = await pool.request()
      .input("TenDangNhap", sql.NVarChar, username)
      .input("MatKhau", sql.NVarChar, password)
      .query(`
        SELECT MaND, HoTen, TenDangNhap, VaiTro, Email
        FROM NguoiDung
        WHERE TenDangNhap = @TenDangNhap AND MatKhau = @MatKhau
      `);

    if (result.recordset.length > 0) {
      const user = result.recordset[0];

      res.json({
        success: true,
        message: "Đăng nhập thành công!",
        user: {
          id: user.MaND,
          name: user.HoTen,
          username: user.TenDangNhap,
          role: user.VaiTro, // 👈 đây là biến bạn cần
          email: user.Email,
        },
      });
    } else {
      res.status(401).json({
        success: false,
        message: "Sai tài khoản hoặc mật khẩu.",
      });
    }
  } catch (err) {
    console.error("❌ Lỗi đăng nhập:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
}
