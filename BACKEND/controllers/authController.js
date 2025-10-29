import sql from "mssql";
import { getConnection } from "../config/db.js";

// ✅ API: Đăng ký tài khoản
export async function register(req, res) {
  const { HoTen, Phai, SDT, Email, DiaChi, username, password } = req.body;

  if (!username || !password || !HoTen) {
    return res.status(400).json({ message: "Vui lòng nhập đủ thông tin cần thiết" });
  }

  try {
    const pool = await getConnection();

    // Kiểm tra trùng username hoặc email
    const check = await pool.request()
      .input("username", sql.VarChar, username)
      .input("Email", sql.VarChar, Email)
      .query("SELECT * FROM NguoiDung WHERE username = @username OR Email = @Email");

    if (check.recordset.length > 0) {
      return res.status(400).json({ message: "Username hoặc Email đã tồn tại!" });
    }

    // Chèn người dùng mới, mặc định vai trò là User
    await pool.request()
      .input("HoTen", sql.NVarChar, HoTen)
      .input("Phai", sql.NVarChar, Phai)
      .input("SDT", sql.VarChar, SDT)
      .input("Email", sql.VarChar, Email)
      .input("DiaChi", sql.NVarChar, DiaChi)
      .input("username", sql.VarChar, username)
      .input("password", sql.VarChar, password)
      .input("vaitro", sql.VarChar, "User")
      .query(`
        INSERT INTO NguoiDung (HoTen, Phai, SDT, Email, DiaChi, username, password, vaitro)
        VALUES (@HoTen, @Phai, @SDT, @Email, @DiaChi, @username, @password, @vaitro)
      `);

    res.status(201).json({ message: "Đăng ký thành công!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
}
