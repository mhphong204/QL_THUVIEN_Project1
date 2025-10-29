import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Addbook.css"; 

function AddBook() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    TenDauSach: "",
    TacGia: "",
    NhaXuatBan: "",
    ISBN: "",
    NamXuatBan: "",
    LanXuatBan: "",
    GiaBia: "",
    NgonNgu: "",
    MaTL: "",
    MaKe: "",
    SoLuong: "",
  });
  // State mới để lưu trữ File object của hình ảnh
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const API_URL = "http://localhost:3000/api/booklist";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Tạo URL tạm thời để hiển thị hình ảnh xem trước
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Tạo đối tượng FormData để gửi dữ liệu dạng multipart/form-data
    const formData = new FormData();
    // Thêm các trường dữ liệu văn bản
    for (const key in form) {
      formData.append(key, form[key]);
    }
    // 2. Thêm file hình ảnh vào FormData
    if (file) {
      // Tên 'Hinh' phải khớp với tên trường mà backend (Multer,...) mong đợi
      formData.append("Hinh", file); 
    }

    try {
      // Quan trọng: axios sẽ tự động đặt Content-Type là 'multipart/form-data' khi gửi FormData
      await axios.post(API_URL, formData);
      
      alert("Thêm đầu sách thành công!");
      navigate("/books");
    } catch (err) {
      console.error("Lỗi thêm sách:", err);
      // Bạn có thể cố gắng lấy thông báo lỗi từ backend nếu có
      const errorMessage = err.response?.data?.message || "Thêm thất bại!";
      alert(errorMessage);
    }
  };

  return (
    <div className="add-book-container">
      <h2 className="add-book-title">📚 Thêm Đầu Sách Mới</h2>
      <hr className="divider" />
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-grid">
          {/* Cột 1: Thông tin cơ bản */}
          <div className="form-column">
            <div className="form-group required">
              <label htmlFor="TenDauSach">Tên đầu sách:</label>
              <input name="TenDauSach" id="TenDauSach" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="TacGia">Tác giả:</label>
              <input name="TacGia" id="TacGia" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="NhaXuatBan">Nhà xuất bản:</label>
              <input name="NhaXuatBan" id="NhaXuatBan" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="ISBN">ISBN:</label>
              <input name="ISBN" id="ISBN" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="NgonNgu">Ngôn ngữ:</label>
              <input name="NgonNgu" id="NgonNgu" onChange={handleChange} />
            </div>
          </div>
          
          {/* Cột 2: Thông tin chi tiết */}
          <div className="form-column">
            <div className="form-group">
              <label htmlFor="NamXuatBan">Năm XB:</label>
              <input name="NamXuatBan" id="NamXuatBan" type="number" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="LanXuatBan">Lần XB:</label>
              <input name="LanXuatBan" id="LanXuatBan" type="number" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="GiaBia">Giá bìa (VNĐ):</label>
              <input name="GiaBia" id="GiaBia" type="number" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="MaTL">Mã thể loại:</label>
              <input name="MaTL" id="MaTL" onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="MaKe">Mã kệ:</label>
              <input name="MaKe" id="MaKe" onChange={handleChange} />
            </div>
            <div className="form-group required">
              <label htmlFor="SoLuong">Số lượng nhập:</label>
              <input name="SoLuong" id="SoLuong" type="number" onChange={handleChange} required />
            </div>
          </div>
          
          {/* Cột 3: Xử lý hình ảnh */}
          <div className="form-column image-upload-section">
            <div className="form-group">
              <label>Hình ảnh bìa sách:</label>
              <input 
                type="file" 
                name="file" 
                accept="image/*" 
                onChange={handleFileChange} 
                className="file-input-hidden" 
                id="file-upload"
              />
              <label htmlFor="file-upload" className="custom-file-upload">
                {file ? file.name : "⬆️ Chọn tệp hình ảnh"}
              </label>
            </div>
            
            <div className="image-preview">
              {previewUrl ? (
                // Hiển thị hình ảnh xem trước nếu đã chọn tệp
                <img src={previewUrl} alt="Xem trước bìa sách" />
              ) : (
                // Văn bản/placeholder khi chưa có hình ảnh
                <p>Chưa có hình ảnh</p>
              )}
            </div>
          </div>
        </div>

        {/* Nút hành động */}
        <div className="form-actions">
          <button type="submit" className="btn-save">
            ✅ Lưu Đầu Sách
          </button>
          <button type="button" onClick={() => navigate("/admin/books")} className="btn-back">
            ⬅️ Quay lại
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddBook;