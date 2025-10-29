// controllers/phieumuonController.js
import sql from "mssql";
import { getConnection } from "../config/db.js";

// 🟩 Lấy danh sách phiếu mượn
export async function getAllPhieuMuon(req, res) {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT pm.MaPM, pm.MaND, nd.HoTen, pm.MaSach, 
             pm.NgayMuon, pm.NgayHenTra, pm.TrangThai
      FROM PhieuMuon pm
      JOIN NguoiDung nd ON pm.MaND = nd.MaND
      JOIN Sach s ON pm.MaSach = s.MaSach
    `);
    res.status(200).json(result.recordset);
  } catch (err) {
    console.error("❌ Lỗi getAllPhieuMuon:", err);
    res.status(500).json({ message: err.message });
  }
}

// 🟩 Thêm phiếu mượn
export async function createPhieuMuon(req, res) {
  const { MaND, MaSach, NgayMuon, NgayHenTra, TrangThai } = req.body;
  try {
    const pool = await getConnection();
    await pool.request().query(`
      INSERT INTO PhieuMuon (MaND, MaSach, NgayMuon, NgayHenTra, TrangThai)
      VALUES ('${MaND}', '${MaSach}', '${NgayMuon}', '${NgayHenTra}', N'${TrangThai}')
    `);
    res.status(201).json({ message: "✅ Thêm phiếu mượn thành công" });
  } catch (err) {
    console.error("❌ Lỗi createPhieuMuon:", err);
    res.status(500).json({ message: err.message });
  }
}

// 🟩 Sửa phiếu mượn
export async function updatePhieuMuon(req, res) {
  const { id } = req.params;
  const { MaND, MaSach, NgayMuon, NgayHenTra, TrangThai } = req.body;
  try {
    const pool = await getConnection();
    await pool.request().query(`
      UPDATE PhieuMuon
      SET MaND='${MaND}', MaSach='${MaSach}', NgayMuon='${NgayMuon}', 
          NgayHenTra='${NgayHenTra}', TrangThai=N'${TrangThai}'
      WHERE MaPM='${id}'
    `);
    res.status(200).json({ message: "✅ Cập nhật phiếu mượn thành công" });
  } catch (err) {
    console.error("❌ Lỗi updatePhieuMuon:", err);
    res.status(500).json({ message: err.message });
  }
}

// 🟩 Xóa phiếu mượn
export async function deletePhieuMuon(req, res) {
  const { id } = req.params;
  try {
    const pool = await getConnection();
    await pool.request().query(`DELETE FROM PhieuMuon WHERE MaPM='${id}'`);
    res.status(200).json({ message: "✅ Xóa phiếu mượn thành công" });
  } catch (err) {
    console.error("❌ Lỗi deletePhieuMuon:", err);
    res.status(500).json({ message: err.message });
  }
}
