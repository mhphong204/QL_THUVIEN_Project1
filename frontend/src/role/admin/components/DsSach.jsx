import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function BookList() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);

  const API_URL = "http://localhost:3000/api/booklist";

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    axios
      .get(API_URL)
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Lỗi khi gọi API:", err));
  };

  const handleEdit = (book) => {
    setEditingBook(book);
  };

  const handleSaveEdit = async () => {
    if (!editingBook) return;
    try {
      await axios.put(`${API_URL}/${editingBook.MaDauSach}`, editingBook);
      fetchBooks();
      setEditingBook(null);
    } catch (err) {
      console.error("Lỗi cập nhật:", err);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa đầu sách này không?")) {
      axios.delete(`${API_URL}/${id}`).then(fetchBooks);
    }
  };

  const filteredBooks = books.filter((b) =>
    [b.TenDauSach, b.TacGia, b.NhaXuatBan, b.ISBN, b.NgonNgu]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>📚 Danh sách đầu sách</h2>

      <div style={{ marginBottom: "10px" }}>
        <Link to="/admin/addbook">
          <button>➕ Thêm đầu sách mới</button>
        </Link>
      </div>

      <input
        type="text"
        placeholder="🔍 Tìm kiếm..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "6px", width: "250px", marginBottom: "10px" }}
      />

      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Mã</th>
            <th>Tên đầu sách</th>
            <th>Tác giả</th>
            <th>Nhà XB</th>
            <th>ISBN</th>
            <th>Năm XB</th>
            <th>Giá bìa</th>
            <th>Ngôn ngữ</th>
            <th>Số lượng</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {filteredBooks.map((b) => (
            <tr key={b.MaDauSach}>
              <td>{b.MaDauSach}</td>
              <td>{b.TenDauSach}</td>
              <td>{b.TacGia}</td>
              <td>{b.NhaXuatBan}</td>
              <td>{b.ISBN}</td>
              <td>{b.NamXuatBan}</td>
              <td>{b.GiaBia}</td>
              <td>{b.NgonNgu}</td>
              <td>{b.SoLuong}</td>
              <td>
                <button onClick={() => handleEdit(b)}>✏️ Sửa</button>
                <button onClick={() => handleDelete(b.MaDauSach)}>🗑️ Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingBook && (
        <div style={{ marginTop: "20px", background: "#eee", padding: "10px" }}>
          <h3>📝 Chỉnh sửa sách</h3>
          <input
            name="TenDauSach"
            value={editingBook.TenDauSach}
            onChange={(e) => setEditingBook({ ...editingBook, TenDauSach: e.target.value })}
          />
          <input
            name="TacGia"
            value={editingBook.TacGia}
            onChange={(e) => setEditingBook({ ...editingBook, TacGia: e.target.value })}
          />
          <button onClick={handleSaveEdit}>💾 Lưu</button>
          <button onClick={() => setEditingBook(null)}>❌ Hủy</button>
        </div>
      )}
    </div>
  );
}

export default BookList;
