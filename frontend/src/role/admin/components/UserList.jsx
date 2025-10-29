import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    MaND: "",
    HoTen: "",
    Phai: "",
    SDT: "",
    Email: "",
    DiaChi: "",
    username: "",
    password: "",
    vaitro: "",
  });
  const [editing, setEditing] = useState(false);

  const API_URL = "http://localhost:3000/api/users";

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios
      .get(API_URL)
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Lỗi khi gọi API:", err));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (editing) {
      axios.put(`${API_URL}/${form.MaND}`, form).then(fetchUsers);
      setEditing(false);
    } else {
      axios.post(API_URL, form).then(fetchUsers);
    }
    setForm({
      MaND: "",
      HoTen: "",
      Phai: "",
      SDT: "",
      Email: "",
      DiaChi: "",
      username: "",
      password: "",
      vaitro: "",
    });
  };

  const handleEdit = (user) => {
    setForm(user);
    setEditing(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa người dùng này không?")) {
      axios.delete(`${API_URL}/${id}`).then(fetchUsers);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>👤 Quản Lý Người Dùng</h2>

      {/* FORM */}
      <div style={{ marginBottom: "20px" }}>
        <form>
          
          <input
            name="HoTen"
            placeholder="Họ Tên"
            value={form.HoTen}
            onChange={handleChange}
          />
          <input
            name="Phai"
            placeholder="Giới tính"
            value={form.Phai}
            onChange={handleChange}
          />
          <input
            name="SDT"
            placeholder="SĐT"
            value={form.SDT}
            onChange={handleChange}
          />
          <input
            name="Email"
            placeholder="Email"
            value={form.Email}
            onChange={handleChange}
          />
          <input
            name="DiaChi"
            placeholder="Địa chỉ"
            value={form.DiaChi}
            onChange={handleChange}
          />
          <input
            name="username"
            placeholder="Tên đăng nhập"
            value={form.username}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Mật khẩu"
            value={form.password}
            onChange={handleChange}
          />
          <input
            name="vaitro"
            placeholder="Vai trò"
            value={form.vaitro}
            onChange={handleChange}
          />
        </form>
        <button onClick={handleSubmit}>
          {editing ? "✅ Cập nhật" : "➕ Thêm mới"}
        </button>
      </div>

      <input
        type="text"
        placeholder="Tìm kiếm người dùng..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "6px", width: "250px", marginBottom: "10px" }}
      />

      {/* TABLE */}
      <table
        border="1"
        cellPadding="8"
        cellSpacing="0"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Mã ND</th>
            <th>Họ Tên</th>
            <th>Phái</th>
            <th>SĐT</th>
            <th>Email</th>
            <th>Địa chỉ</th>
            <th>Username</th>
            <th>Vai trò</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users
            .filter((u) => {
              const keyword = search.toLowerCase();
              return (
                (u.HoTen?.toLowerCase() || "").includes(keyword) ||
                (u.Phai?.toLowerCase() || "").includes(keyword) ||
                (u.SDT?.toLowerCase() || "").includes(keyword) ||
                (u.Email?.toLowerCase() || "").includes(keyword) ||
                (u.DiaChi?.toLowerCase() || "").includes(keyword) ||
                (u.username?.toLowerCase() || "").includes(keyword) ||
                (u.vaitro?.toLowerCase() || "").includes(keyword)
              );
            })
            .map((u) => (
              <tr key={u.MaND}>
                <td>{u.MaND}</td>
                <td>{u.HoTen}</td>
                <td>{u.Phai}</td>
                <td>{u.SDT}</td>
                <td>{u.Email}</td>
                <td>{u.DiaChi}</td>
                <td>{u.username}</td>
                <td>{u.vaitro}</td>
                <td>
                  <button onClick={() => handleEdit(u)}>✏️ Sửa</button>
                  <button onClick={() => handleDelete(u.MaND)}>🗑️ Xóa</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;

