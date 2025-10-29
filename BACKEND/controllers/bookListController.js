import sql from "mssql";
import { getConnection } from "../config/db.js";

//
//  LẤY DANH SÁCH ĐẦU SÁCH
//
export async function getAllBooks(req, res) {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT MaDauSach, TenDauSach, TacGia, NhaXuatBan, ISBN, 
             NamXuatBan, LanXuatBan, GiaBia, NgonNgu, 
             MaTL, MaKe, SoLuong, Hinh
      FROM DauSach
    `);
    res.status(200).json(result.recordset);
  } catch (err) {
    console.error("❌ Lỗi lấy danh sách:", err);
    res.status(500).json({ message: err.message });
  }
}

//
//  THÊM MỚI ĐẦU SÁCH
//
export async function createBook(req, res) {
  const {
    TenDauSach,
    TacGia,
    NhaXuatBan,
    ISBN,
    NamXuatBan,
    LanXuatBan,
    GiaBia,
    NgonNgu,
    MaTL,
    MaKe,
    SoLuong,
    Hinh,
  } = req.body;

  try {
    const pool = await getConnection();
    await pool.request()
      .input("TenDauSach", sql.NVarChar, TenDauSach)
      .input("TacGia", sql.NVarChar, TacGia)
      .input("NhaXuatBan", sql.NVarChar, NhaXuatBan)
      .input("ISBN", sql.NVarChar, ISBN)
      .input("NamXuatBan", sql.Int, NamXuatBan || null)
      .input("LanXuatBan", sql.Int, LanXuatBan || null)
      .input("GiaBia", sql.Decimal(10, 2), GiaBia || 0)
      .input("NgonNgu", sql.NVarChar, NgonNgu)
      .input("MaTL", sql.Int, MaTL)
      .input("MaKe", sql.Int, MaKe)
      .input("SoLuong", sql.Int, SoLuong || 0)
      .input("Hinh", sql.NVarChar, Hinh)
      .query(`
        INSERT INTO DauSach
        (TenDauSach, TacGia, NhaXuatBan, ISBN, NamXuatBan, LanXuatBan,
         GiaBia, NgonNgu, MaTL, MaKe, SoLuong, Hinh)
        VALUES
        (@TenDauSach, @TacGia, @NhaXuatBan, @ISBN, @NamXuatBan, @LanXuatBan,
         @GiaBia, @NgonNgu, @MaTL, @MaKe, @SoLuong, @Hinh)
      `);

    res.status(201).json({ message: "✅ Thêm đầu sách thành công!" });
  } catch (err) {
    console.error("❌ Lỗi thêm đầu sách:", err);
    res.status(500).json({ message: err.message });
  }
}

//
//  CẬP NHẬT THÔNG TIN ĐẦU SÁCH
//
export async function updateBook(req, res) {
  const { id } = req.params;
  const {
    TenDauSach,
    TacGia,
    NhaXuatBan,
    ISBN,
    NamXuatBan,
    LanXuatBan,
    GiaBia,
    NgonNgu,
    MaTL,
    MaKe,
    SoLuong,
    Hinh,
  } = req.body;

  try {
    const pool = await getConnection();
    await pool.request()
      .input("MaDauSach", sql.Int, id)
      .input("TenDauSach", sql.NVarChar, TenDauSach)
      .input("TacGia", sql.NVarChar, TacGia)
      .input("NhaXuatBan", sql.NVarChar, NhaXuatBan)
      .input("ISBN", sql.NVarChar, ISBN)
      .input("NamXuatBan", sql.Int, NamXuatBan || null)
      .input("LanXuatBan", sql.Int, LanXuatBan || null)
      .input("GiaBia", sql.Decimal(10, 2), GiaBia || 0)
      .input("NgonNgu", sql.NVarChar, NgonNgu)
      .input("MaTL", sql.Int, MaTL)
      .input("MaKe", sql.Int, MaKe)
      .input("SoLuong", sql.Int, SoLuong || 0)
      .input("Hinh", sql.NVarChar, Hinh)
      .query(`
        UPDATE DauSach
        SET TenDauSach = @TenDauSach,
            TacGia = @TacGia,
            NhaXuatBan = @NhaXuatBan,
            ISBN = @ISBN,
            NamXuatBan = @NamXuatBan,
            LanXuatBan = @LanXuatBan,
            GiaBia = @GiaBia,
            NgonNgu = @NgonNgu,
            MaTL = @MaTL,
            MaKe = @MaKe,
            SoLuong = @SoLuong,
            Hinh = @Hinh
        WHERE MaDauSach = @MaDauSach
      `);

    res.status(200).json({ message: "✅ Cập nhật đầu sách thành công!" });
  } catch (err) {
    console.error("❌ Lỗi cập nhật đầu sách:", err);
    res.status(500).json({ message: err.message });
  }
}

//
// 🟢 XÓA ĐẦU SÁCH
//
export async function deleteBook(req, res) {
  const { id } = req.params;
  try {
    const pool = await getConnection();
    await pool.request()
      .input("MaDauSach", sql.Int, id)
      .query("DELETE FROM DauSach WHERE MaDauSach = @MaDauSach");

    res.status(200).json({ message: "🗑️ Xóa đầu sách thành công!" });
  } catch (err) {
    console.error("❌ Lỗi xóa đầu sách:", err);
    res.status(500).json({ message: err.message });
  }
}
