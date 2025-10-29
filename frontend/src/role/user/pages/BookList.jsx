import React from "react";
import "../styles/BookList.css";

function BookList() {
  const books = [
    { id: 1, title: "Clean Code", img: "https://via.placeholder.com/120x160" },
    { id: 2, title: "Design Patterns", img: "https://via.placeholder.com/120x160" },
    { id: 3, title: "JavaScript: The Good Parts", img: "https://via.placeholder.com/120x160" },
  ];

  return (
    <div className="main-content">
      {/* HEADER */}
      <header className="main-header">
        <div className="logo">BookStore 🛒</div>
        <div className="search-bar">
          <input type="text" placeholder="Tìm kiếm sách, tác giả..." />
          <button>🔍</button>
        </div>
      </header>

      {/* CONTENT */}
      <div className="main-content-wrapper">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <h2>Thể Loại</h2>
          <ul className="category-list">
            <li><a href="#" className="active">Tất Cả (120)</a></li>
            <li><a href="#">Tiểu Thuyết (35)</a></li>
            <li><a href="#">Kinh Tế (22)</a></li>
            <li><a href="#">Khoa Học (18)</a></li>
            <li><a href="#">Lịch Sử (15)</a></li>
            <li><a href="#">Văn Học (30)</a></li>
          </ul>
        </aside>

        {/* BOOK LIST SECTION */}
        <main className="book-section">
          <h1 className="section-title">✨ Sách Mới Nổi Bật</h1>

          <div className="book-list">
            <div className="book-card">
              <img
                src="placeholder-book1.jpg"
                alt="Bìa sách 1"
                className="book-cover"
              />
              <div className="book-details">
                <span className="book-category">Tiểu Thuyết</span>
                <h3 className="book-title">Bí Mật Của Rừng Sâu</h3>
                <p className="book-author">Tác giả Nguyễn Văn A</p>
                <div className="rating">⭐⭐⭐⭐ (4.5)</div>
                <div className="price-container">
                  <span className="current-price">149.000 VNĐ</span>
                  <span className="old-price">199.000 VNĐ</span>
                </div>
                <button className="add-to-cart-btn">➕ Thêm vào Giỏ</button>
              </div>
            </div>

            <div className="book-card">
              <img
                src="placeholder-book2.jpg"
                alt="Bìa sách 2"
                className="book-cover"
              />
              <div className="book-details">
                <span className="book-category">Kinh Tế</span>
                <h3 className="book-title">Lãnh Đạo Thế Kỷ 21</h3>
                <p className="book-author">Tác giả Trần Thị B</p>
                <div className="rating">⭐⭐⭐⭐⭐ (5.0)</div>
                <div className="price-container">
                  <span className="current-price">220.000 VNĐ</span>
                </div>
                <button className="add-to-cart-btn">➕ Đặt Chỗ</button>
              </div>
            </div>

            {/* Duyệt danh sách sách từ mảng */}
            {books.map((book) => (
              <div key={book.id} className="book-card">
                <img src={book.img} alt={book.title} className="book-cover" />
                <div className="book-details">
                  <span className="book-category">Khác</span>
                  <h3 className="book-title">{book.title}</h3>
                  <button className="add-to-cart-btn">Đặt Chỗ</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default BookList;
