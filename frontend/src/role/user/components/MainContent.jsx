import React from "react";

import { Link } from "react-router-dom";
const books = [
  { id: 1, title: '206 Món Canh Dinh Dưỡng Cho Trẻ Em', image: 'book-cover-1.jpg' },
  { id: 2, title: '120 Món Súp Bổ Dưỡng Cho Trẻ Em và Người Lớn', image: 'book-cover-2.jpg' },
  { id: 3, title: 'Ẩm Thực Giúp Trí Thông Minh Mọc Giới', image: 'book-cover-3.jpg' },
  { id: 4, title: 'Thực Dưỡng Dinh Dưỡng Cho Bé Từ 1 Đến 3 Tuổi', image: 'book-cover-4.jpg' },
];
function MainContent() {
  return (
    <div className="main-content">
      {/* Banner Giảm Giá */}
      <div className="discount-banners">
        <div className="banner free-ship-banner">
          <p>Sách hay</p>
          <p className="free-ship-tag">FREE SHIP</p>
          <p>Giảm tối đa 500K</p>
        </div>
        <div className="banner limit-discount-banner">
          <div className="discount-header">
            <span className="stock">Số lượng có hạn</span>
            <span className="discount-tag">Giảm</span>
          </div>
          <p className="discount-value">tối đa 500K₫</p>
          <button className="save-button">Lưu</button>
          <p className="order-details">Đơn hàng tối thiểu: 0₫</p>
          <p className="conditions">Đang hết nhanh • HS • <a href="#">Điều kiện</a></p>
        </div>
      </div>

      {/* Danh mục Sách - Ẩm thực */}
      <div className="book-section">
        <div className="section-header food-category-header">
          Ẩm thực - Nấu ăn
        </div>
        <div className="book-list">
          {books.map(book => (
            <div key={book.id} className="book-card">
              <img src={`/images/${book.image}`} alt={book.title} />
              <p className="book-title">{book.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MainContent;
