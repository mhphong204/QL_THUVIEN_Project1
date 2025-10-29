import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddPhieuMuon() {
  const [form, setForm] = useState({
    MaND: "",
    MaSach: "",
    NgayMuon: "",
    NgayHenTra: "",
    TrangThai: "",
  });

  const navigate = useNavigate();
  const API_URL = "http://localhost:3000/api/phieumuon";

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      await axios.post(API_URL, form);
      alert("✅ Thêm phiếu mượn thành công!");
      navigate("/admin/borrowers"); // quay lại danh sách phiếu mượn
    } catch (err) {
      console.error("❌ Lỗi thêm phiếu mượn:", err);
      alert("❌ Lỗi khi thêm phiếu mượn!");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>➕ Thêm Phiếu Mượn Mới</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 400 }}>
        <input
          name="MaND"
          placeholder="Mã người dùng"
          value={form.MaND}
          onChange={handleChange}
        />
        <input
          name="MaSach"
          placeholder="Mã sách"
          value={form.MaSach}
          onChange={handleChange}
        />
        <input
          type="date"
          name="NgayMuon"
          value={form.NgayMuon}
          onChange={handleChange}
        />
        <input
          type="date"
          name="NgayHenTra"
          value={form.NgayHenTra}
          onChange={handleChange}
        />
        <input
          name="TrangThai"
          placeholder="Trạng thái (VD: Đang mượn, Đã trả, Quá hạn)"
          value={form.TrangThai}
          onChange={handleChange}
        />
        <button onClick={handleSubmit} style={{ padding: "8px 12px" }}>
          💾 Lưu phiếu mượn
        </button>
        <button
          onClick={() => navigate("/admin/borrowers")}
          style={{ padding: "8px 12px", background: "#ccc" }}
        >
          ⬅ Quay lại danh sách
        </button>
      </div>
    </div>
  );
}

export default AddPhieuMuon;
