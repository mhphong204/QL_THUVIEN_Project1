import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <section id="home" className="hero-section">
        <div className="auth-buttons-corner">
        <a href="/login" className="btn-primary-corner">Đăng nhập</a>
        <a href="register" className="btn-primary-corner">Đăng ký</a>
    </div>
        <div className="hero-content">
          <h1>Khám Phá Thế Giới Tri Thức Tại Thư Viện Của Chúng Tôi</h1>
          <p>Nơi hội tụ những câu chuyện, kiến thức và nguồn cảm hứng bất tận.</p>
          <a href="#about" className="btn-primary">Tìm Hiểu Thêm</a>
          
        </div>
      </section>  

      <section id="about" className="about-section">
        <div className="container">
          <h2>Về Thư Viện Tri Thức</h2>
          <p className="intro-text">
            Chúng tôi tự hào là một trong những thư viện hàng đầu, nơi cung cấp
            một môi trường học tập và khám phá lý tưởng cho mọi lứa tuổi.
          </p>
          <div className="about-grid">
            <div className="about-item">
              <h3>Lịch Sử Hình Thành</h3>
              <p>
                Được thành lập vào năm 1985, Thư Viện Tri Thức đã trải qua hơn
                ba thập kỷ phát triển, không ngừng mở rộng bộ sưu tập và nâng
                cao chất lượng dịch vụ để đáp ứng nhu cầu của cộng đồng.
              </p>
            </div>
            <div className="about-item">
              <h3>Sứ Mệnh Của Chúng Tôi</h3>
              <p>
                Sứ mệnh của chúng tôi là truyền cảm hứng đọc, thúc đẩy học tập
                suốt đời và cung cấp quyền truy cập công bằng vào thông tin cho
                tất cả mọi người, góp phần xây dựng một xã hội tri thức.
              </p>
            </div>
            <div className="about-item">
              <h3>Giá Trị Cốt Lõi</h3>
              <p>
                Chúng tôi đề cao sự đa dạng, đổi mới, chất lượng dịch vụ và tinh
                thần cộng đồng. Mỗi thành viên đều được khuyến khích khám phá và
                phát triển tiềm năng của bản thân.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="collections" className="collections-section">
        <div className="container">
          <h2>Các Bộ Sưu Tập Nổi Bật</h2>
          <div className="collections-grid">
            <div className="collection-card">
              <img src="https://placehold.co/300x200/F0F8FF/000000?text=Sách+Văn+Học" alt="Sách Văn Học" />
              <h3>Sách Văn Học Kinh Điển</h3>
              <p>Khám phá những tác phẩm bất hủ của nền văn học thế giới và Việt Nam.</p>
            </div>
            <div className="collection-card">
              <img src="https://placehold.co/300x200/E0FFFF/000000?text=Sách+Khoa+Học" alt="Sách Khoa Học" />
              <h3>Khoa Học & Công Nghệ</h3>
              <p>Cập nhật những kiến thức mới nhất về khoa học, công nghệ và phát minh.</p>
            </div>
            <div className="collection-card">
              <img src="https://placehold.co/300x200/F5FFFA/000000?text=Sách+Thiếu+Nhi" alt="Sách Thiếu Nhi" />
              <h3>Góc Sách Thiếu Nhi</h3>
              <p>Thế giới đầy màu sắc dành cho các bạn nhỏ với truyện cổ tích, sách khoa học và trò chơi.</p>
            </div>
            <div className="collection-card">
              <img src="https://placehold.co/300x200/FFFACD/000000?text=Tài+Liệu+Nghiên+Cứu" alt="Tài Liệu Nghiên Cứu" />
              <h3>Tài Liệu Nghiên Cứu</h3>
              <p>Nguồn tài liệu phong phú cho sinh viên, giảng viên và các nhà nghiên cứu.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="gallery-section">
        <div className="container">
          <h2>Không Gian Thư Viện</h2>
          <p className="intro-text">
            Một vài hình ảnh về không gian yên tĩnh và hiện đại của thư viện chúng tôi.
          </p>
          <div className="gallery-grid">
            <img src="https://placehold.co/400x300/B0E0E6/000000?text=Phòng+Đọc+Chung" alt="Phòng Đọc Chung" />
            <img src="https://placehold.co/400x300/ADD8E6/000000?text=Khu+Vực+Máy+Tính" alt="Khu Vực Máy Tính" />
            <img src="https://placehold.co/400x300/87CEEB/000000?text=Góc+Yên+Tĩnh" alt="Góc Yên Tĩnh" />
            <img src="https://placehold.co/400x300/6495ED/000000?text=Kệ+Sách" alt="Kệ Sách" />
            <img src="https://placehold.co/400x300/4682B4/000000?text=Phòng+Hội+Thảo" alt="Phòng Hội Thảo" />
            <img src="https://placehold.co/400x300/4169E1/000000?text=Lối+Vào" alt="Lối Vào" />
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <h2>Liên Hệ & Vị Trí</h2>
          <div className="contact-info">
            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <p>Địa chỉ: 140 Lê Trọng Tấn</p>
            </div>
            <div className="info-item">
              <i className="fas fa-phone-alt"></i>
              <p>Điện thoại: 079-9696-413</p>
            </div>
            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <p>Email: mhphong606@gmail.com</p>
            </div>
            <div className="info-item">
              <i className="fas fa-clock"></i>
              <p>
                Giờ mở cửa: Thứ Hai - Thứ Sáu: 8:00 - 20:00 | Thứ Bảy - Chủ Nhật: 9:00 - 18:00
              </p>
            </div>
          </div>

          <div className="map-placeholder">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.44717651711!2d106.69728801533203!3d10.77698899232095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f3a37d9e2e5%3A0x8e8e7e1e1e1e1e1e!2zSOG7jWMgdmnhu4duIEvhu7kgdGh14bqtdCBN4bqtdCBtYSDEkMOgbyBU4bqhbyBDSUQ!5e0!3m2!1svi!2s!4v1678886400000!5m2!1svi!2s"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Library Location Map"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>© 2025 Thư Viện Tri Thức. Tất cả bản quyền được bảo lưu.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About;
