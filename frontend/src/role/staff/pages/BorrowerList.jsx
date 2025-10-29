import React, { useState } from "react";
//import "../styles/About.css";
import { Link } from "react-router-dom";

function BorrowerList() {
  const [borrowers, setBorrowers] = useState([
    {
      id: 1,
      name: "Nguyễn Văn A",
      readerId: "BD001",
      bookTitle: "Bí Mật Của Rừng Sâu",
      borrowDate: "2025-09-20",
      returnDate: "2025-10-05",
      status: "Chưa trả",
    },
    {
      id: 2,
      name: "Trần Thị B",
      readerId: "BD002",
      bookTitle: "Lãnh Đạo Thế Kỷ 21",
      borrowDate: "2025-09-25",
      returnDate: "2025-10-10",
      status: "Đã trả",
    },
  ]);

  // Hàm xóa người mượn
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa người mượn này?");
    if (confirmDelete) {
      setBorrowers(borrowers.filter((b) => b.id !== id));
    }
  };

  // Hàm đổi trạng thái
  const toggleStatus = (id) => {
    setBorrowers(
      borrowers.map((b) =>
        b.id === id
          ? { ...b, status: b.status === "Đã trả" ? "Chưa trả" : "Đã trả" }
          : b
      )
    );
  };

  return (
    <div className="borrower-page">
      <header className="main-header">
        <div className="logo">📚 Quản Lý Người Mượn</div>
      </header>

      <main className="borrower-content">
        <h1 className="section-title">👥 Danh Sách Người Mượn</h1>

        <table className="borrower-table">
          <thead>
            <tr>
              <th>Mã Bạn Đọc</th>
              <th>Họ Tên</th>
              <th>Tên Sách</th>
              <th>Ngày Mượn</th>
              <th>Hạn Trả</th>
              <th>Trạng Thái</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {borrowers.map((b) => (
              <tr key={b.id}>
                <td>{b.readerId}</td>
                <td>{b.name}</td>
                <td>{b.bookTitle}</td>
                <td>{b.borrowDate}</td>
                <td>{b.returnDate}</td>
                <td>
                  <span
                    className={
                      b.status === "Đã trả" ? "status-paid" : "status-unpaid"
                    }
                  >
                    {b.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => toggleStatus(b.id)}
                  >
                    🔁 Đổi trạng thái
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(b.id)}
                  >
                    ❌ Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default BorrowerList;
