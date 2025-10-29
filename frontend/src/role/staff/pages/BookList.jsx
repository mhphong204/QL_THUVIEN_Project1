// src/components/BookList.jsx (Thiết kế lại)

import React from "react";
import "../styles/BookList.css";

function BookList() {
  const books = [
    { 
      id: 1, 
      title: "Clean Code", 
      author: "Robert C. Martin", 
      category: "Lập Trình", 
      price: 249000, 
      oldPrice: 299000, 
      rating: 4.8, 
      img: "https://via.placeholder.com/280x420/1a73e8/ffffff?text=Clean+Code" 
    },
    { 
      id: 2, 
      title: "Design Patterns", 
      author: "Erich Gamma, et al.", 
      category: "Khoa Học", 
      price: 195000, 
      oldPrice: null, 
      rating: 4.5, 
      img: "https://via.placeholder.com/280x420/00c853/ffffff?text=Design+Patterns" 
    },
    { 
      id: 3, 
      title: "JavaScript: The Good Parts", 
      author: "Douglas Crockford", 
      category: "Công Nghệ", 
      price: 120000, 
      oldPrice: 150000, 
      rating: 4.6, 
      img: "https://via.placeholder.com/280x420/f44336/ffffff?text=JS+Good+Parts" 
    },
    { 
      id: 4, 
      title: "Tâm Lý Học Đám Đông", 
      author: "Gustave Le Bon", 
      category: "Tâm Lý", 
      price: 99000, 
      oldPrice: null, 
      rating: 4.7, 
      img: "https://via.placeholder.com/280x420/ff9800/ffffff?text=Tam+Ly+Hoc" 
    },
    { 
      id: 5, 
      title: "Sapiens: Lược Sử Loài Người", 
      author: "Yuval Noah Harari", 
      category: "Lịch Sử", 
      price: 280000, 
      oldPrice: 350000, 
      rating: 4.9, 
      img: "https://via.placeholder.com/280x420/9c27b0/ffffff?text=Sapiens" 
    },
    // Thêm các sách khác để hiển thị lưới đẹp hơn
  ];
  
  // Hàm định dạng tiền tệ
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };
  
  // Hàm render sao
  const renderRatingStars = (rating) => {
    const fullStars = Math.floor(rating);
    let stars = '⭐'.repeat(fullStars);
    // Có thể thêm logic cho nửa sao nếu cần
    return `${stars} (${rating})`;
  };

  return (
    <div className="main-content">
      {/* HEADER */}
      <header className="main-header">
        <div className="logo-container">
          <div className="logo">BookStore 🛒</div>
          <nav className="main-nav">
            <a href="#" className="active">Sách Mới</a>
            <a href="#">Bán Chạy</a>
            <a href="#">Ưu Đãi</a>
            <a href="#">Liên Hệ</a>
          </nav>
        </div>
        <div className="search-and-action">
          <div className="search-bar">
            <input type="text" placeholder="Tìm kiếm sách, tác giả..." />
            <button aria-label="Tìm kiếm">🔍</button>
          </div>
          <div className="action-icons">
             <button aria-label="Giỏ hàng" className="cart-btn">🛒</button>
             <button aria-label="Hồ sơ" className="profile-btn">👤</button>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div className="main-content-wrapper">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <h2><i className="fas fa-list"></i> Thể Loại Sách</h2>
          <ul className="category-list">
            <li><a href="#" className="active">Tất Cả (120)</a></li>
            <li><a href="#">Tiểu Thuyết (35)</a></li>
            <li><a href="#">Kinh Tế (22)</a></li>
            <li><a href="#">Khoa Học (18)</a></li>
            <li><a href="#">Lịch Sử (15)</a></li>
            <li><a href="#">Văn Học (30)</a></li>
            <li><a href="#">Công Nghệ (10)</a></li>
            <li><a href="#">Tâm Lý (8)</a></li>
          </ul>
          
          {/* Thêm bộ lọc giá/khác nếu cần */}
          <div className="filter-group">
            <h3>Bộ Lọc Nâng Cao</h3>
            <label>
                <input type="checkbox" /> Sách đang giảm giá
            </label>
            {/* ... thêm các bộ lọc khác ... */}
          </div>
        </aside>

        {/* BOOK LIST SECTION */}
        <main className="book-section">
          <h1 className="section-title">✨ Sách Mới Nổi Bật</h1>

          <div className="book-list">
            {/* Duyệt danh sách sách từ mảng */}
            {books.map((book) => (
              <div key={book.id} className="book-card">
                <img
                  src={book.img}
                  alt={book.title}
                  className="book-cover"
                  loading="lazy"
                />
                <div className="book-details">
                  <span className="book-category">{book.category}</span>
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-author">Tác giả: {book.author}</p>
                  <div className="rating">{renderRatingStars(book.rating)}</div>
                  <div className="price-container">
                    <span className="current-price">{formatCurrency(book.price)}</span>
                    {book.oldPrice && (
                      <span className="old-price">{formatCurrency(book.oldPrice)}</span>
                    )}
                  </div>
                  <button className="add-to-cart-btn">
                    <span className="cart-icon">🛒</span> Thêm vào Giỏ
                  </button>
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