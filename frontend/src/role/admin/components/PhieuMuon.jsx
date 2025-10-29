import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function PhieuMuon() {
  const [phieus, setPhieus] = useState([]);
  const [filteredPhieus, setFilteredPhieus] = useState([]);
  const [search, setSearch] = useState("");

  // state cho inline edit form
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    MaPM: "",
    MaND: "",
    MaSach: "",
    NgayMuon: "",
    NgayHenTra: "",
    TrangThai: "",
  });

  const API_URL = "http://localhost:3000/api/phieumuon";

  // Lấy dữ liệu
  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      setPhieus(res.data);
      setFilteredPhieus(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi tải phiếu mượn:", err);
      // bạn có thể hiển thị toast/alert ở đây
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Tìm kiếm
  useEffect(() => {
    const kw = search.trim().toLowerCase();
    if (!kw) {
      setFilteredPhieus(phieus);
      return;
    }
    const filtered = phieus.filter(
      (p) =>
        p.HoTen?.toLowerCase().includes(kw) ||
        p.TenSach?.toLowerCase().includes(kw) ||
        String(p.MaPM).includes(kw) ||
        String(p.MaND).includes(kw) ||
        String(p.MaSach).includes(kw)
    );
    setFilteredPhieus(filtered);
  }, [search, phieus]);

  // Xóa
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa phiếu này không?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchData();
    } catch (err) {
      console.error("❌ Lỗi xóa phiếu mượn:", err);
      alert("Xóa thất bại!");
    }
  };

  // Bắt đầu sửa: load dữ liệu vào editForm và show form
  const handleEdit = (p) => {
    setEditForm({
      MaPM: p.MaPM,
      MaND: p.MaND ?? "",
      MaSach: p.MaSach ?? "",
      // chuẩn hóa ngày sang input type=date (YYYY-MM-DD)
      NgayMuon: p.NgayMuon ? new Date(p.NgayMuon).toISOString().slice(0, 10) : "",
      NgayHenTra: p.NgayHenTra ? new Date(p.NgayHenTra).toISOString().slice(0, 10) : "",
      TrangThai: p.TrangThai ?? "",
    });
    setEditing(true);
    // cuộn xuống form (nếu muốn)
    setTimeout(() => {
      const el = document.getElementById("phieumuon-edit-form");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  // Hủy sửa
  const handleCancelEdit = () => {
    setEditing(false);
    setEditForm({
      MaPM: "",
      MaND: "",
      MaSach: "",
      NgayMuon: "",
      NgayHenTra: "",
      TrangThai: "",
    });
  };

  // Lưu sửa
  const handleSaveEdit = async () => {
    try {
      // validate cơ bản
      if (!editForm.MaPM) return alert("ID phiếu không hợp lệ.");
      // gửi PUT
      const payload = {
        MaND: editForm.MaND,
        MaSach: editForm.MaSach,
        NgayMuon: editForm.NgayMuon || null,
        NgayHenTra: editForm.NgayHenTra || null,
        TrangThai: editForm.TrangThai,
      };
      await axios.put(`${API_URL}/${editForm.MaPM}`, payload);
      await fetchData();
      handleCancelEdit();
      alert("✅ Cập nhật thành công");
    } catch (err) {
      console.error("❌ Lỗi cập nhật phiếu mượn:", err);
      alert("Cập nhật thất bại!");
    }
  };

  // Update edit form fields khi người dùng nhập
  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📘 Quản Lý Phiếu Mượn</h2>

      <div style={{ marginBottom: 15, display: "flex", alignItems: "center", gap: 12 }}>
        <input
          type="text"
          placeholder="🔍 Tìm theo tên người mượn, tên sách, mã..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "60%",
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />

        <Link to="/admin/borrowers/add">
          <button
            style={{
              padding: "8px 12px",
              backgroundColor: "#0d6efd",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            ➕ Thêm phiếu mượn mới
          </button>
        </Link>
      </div>

      {/* Bảng */}
      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", marginTop: 10, borderCollapse: "collapse" }}
      >
        <thead style={{ backgroundColor: "#f7f7f7" }}>
          <tr>
            <th>Mã PM</th>
            <th>Mã ND</th>
            <th>Họ Tên</th>
            <th>Mã Sách</th>
            <th>Tên Sách</th>
            <th>Ngày Mượn</th>
            <th>Ngày Hẹn Trả</th>
            <th>Trạng Thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filteredPhieus.map((p) => (
            <tr key={p.MaPM}>
              <td>{p.MaPM}</td>
              <td>{p.MaND}</td>
              <td>{p.HoTen}</td>
              <td>{p.MaSach}</td>
              <td>{p.TenSach}</td>
              <td>{p.NgayMuon ? new Date(p.NgayMuon).toLocaleDateString() : "—"}</td>
              <td>{p.NgayHenTra ? new Date(p.NgayHenTra).toLocaleDateString() : "—"}</td>
              <td>{p.TrangThai}</td>
              <td>
                <button
                  onClick={() => handleEdit(p)}
                  style={{
                    marginRight: 6,
                    padding: "4px 8px",
                    borderRadius: 6,
                    border: "none",
                    background: "#ffc107",
                    cursor: "pointer",
                  }}
                >
                  ✏️ Sửa
                </button>
                <button
                  onClick={() => handleDelete(p.MaPM)}
                  style={{
                    padding: "4px 8px",
                    borderRadius: 6,
                    border: "none",
                    background: "#dc3545",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}

          {filteredPhieus.length === 0 && (
            <tr>
              <td colSpan="9" style={{ textAlign: "center", color: "#777" }}>
                Không tìm thấy phiếu mượn nào.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Inline edit form (hiện khi editing === true) */}
      {editing && (
        <div
          id="phieumuon-edit-form"
          style={{
            marginTop: 18,
            padding: 16,
            borderRadius: 8,
            border: "1px solid #e0e0e0",
            background: "#fafafa",
            maxWidth: 720,
          }}
        >
          <h3 style={{ marginTop: 0 }}>✏️ Chỉnh sửa phiếu mượn (ID: {editForm.MaPM})</h3>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label> Mã Người Dùng</label>
              <input
                name="MaND"
                value={editForm.MaND}
                onChange={handleEditChange}
                style={{ width: "100%", padding: 8, marginTop: 6 }}
              />
            </div>

            <div>
              <label> Mã Sách</label>
              <input
                name="MaSach"
                value={editForm.MaSach}
                onChange={handleEditChange}
                style={{ width: "100%", padding: 8, marginTop: 6 }}
              />
            </div>

            <div>
              <label> Ngày Mượn</label>
              <input
                type="date"
                name="NgayMuon"
                value={editForm.NgayMuon}
                onChange={handleEditChange}
                style={{ width: "100%", padding: 8, marginTop: 6 }}
              />
            </div>

            <div>
              <label> Ngày Hẹn Trả</label>
              <input
                type="date"
                name="NgayHenTra"
                value={editForm.NgayHenTra}
                onChange={handleEditChange}
                style={{ width: "100%", padding: 8, marginTop: 6 }}
              />
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <label> Trạng Thái</label>
              <input
                name="TrangThai"
                value={editForm.TrangThai}
                onChange={handleEditChange}
                placeholder="Ví dụ: DangMuon, DaTra, QuaHan"
                style={{ width: "100%", padding: 8, marginTop: 6 }}
              />
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <button
              onClick={handleSaveEdit}
              style={{
                padding: "8px 12px",
                background: "#198754",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              💾 Lưu
            </button>

            <button
              onClick={handleCancelEdit}
              style={{
                marginLeft: 8,
                padding: "8px 12px",
                background: "#6c757d",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              ❌ Hủy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PhieuMuon;
