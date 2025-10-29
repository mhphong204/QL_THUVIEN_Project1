import sql from "mssql";
import { getConnection } from "../config/db.js";

// ✅ Lấy danh sách người dùng
export async function getAllUsers(req, res) {
  try {
    const pool = await getConnection();
    const result = await pool.request().query("SELECT * FROM NguoiDung");
    res.status(200).json(result.recordset);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// ✅ Thêm người dùng
export async function createUser(req, res) {
  const { HoTen, Phai, SDT, Email, DiaChi, username, password, vaitro } = req.body;

  try {
    const pool = await getConnection();
    await pool.request()
      .input("HoTen", sql.NVarChar, HoTen)
      .input("Phai", sql.NVarChar, Phai)
      .input("SDT", sql.VarChar, SDT)
      .input("Email", sql.VarChar, Email)
      .input("DiaChi", sql.NVarChar, DiaChi)
      .input("username", sql.VarChar, username)
      .input("password", sql.VarChar, password)
      .input("vaitro", sql.VarChar, vaitro)
      .query(`
        INSERT INTO NguoiDung (HoTen, Phai, SDT, Email, DiaChi, username, password, vaitro)
        VALUES (@HoTen, @Phai, @SDT, @Email, @DiaChi, @username, @password, @vaitro)
      `);
    res.status(201).json({ message: "Thêm người dùng thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// ✅ Sửa người dùng
export async function updateUser(req, res) {
  const { id } = req.params;
  const { HoTen, Phai, SDT, Email, DiaChi, username, password, vaitro } = req.body;

  try {
    const pool = await getConnection();
    await pool.request()
      .input("MaND", sql.Int, id)
      .input("HoTen", sql.NVarChar, HoTen)
      .input("Phai", sql.NVarChar, Phai)
      .input("SDT", sql.VarChar, SDT)
      .input("Email", sql.VarChar, Email)
      .input("DiaChi", sql.NVarChar, DiaChi)
      .input("username", sql.VarChar, username)
      .input("password", sql.VarChar, password)
      .input("vaitro", sql.VarChar, vaitro)
      .query(`
        UPDATE NguoiDung
        SET HoTen = @HoTen,
            Phai = @Phai,
            SDT = @SDT,
            Email = @Email,
            DiaChi = @DiaChi,
            username = @username,
            password = @password,
            vaitro = @vaitro
        WHERE MaND = @MaND
      `);
    res.status(200).json({ message: "Cập nhật người dùng thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// ✅ Xóa người dùng

export async function deleteUser(req, res) {
  const { id } = req.params;

  try {
    const pool = await getConnection();

    // Kiểm tra xem người dùng có nhật ký chưa
    const check = await pool.request()
      .input("MaND", sql.Int, id)
      .query("SELECT COUNT(*) AS count FROM NhatKyHeThong WHERE MaND = @MaND");

    if (check.recordset[0].count > 0) {
      return res.status(400).json({ message: "Không thể xóa: người dùng đã có hoạt động trong hệ thống." });
    }

    await pool.request()
      .input("MaND", sql.Int, id)
      .query("DELETE FROM NguoiDung WHERE MaND = @MaND");

    res.status(200).json({ message: "Xóa người dùng thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}


