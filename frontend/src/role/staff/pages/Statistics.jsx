import React from "react";
import "../styles/Statistic.css";
import { Link } from "react-router-dom";

function Statistic() {
  return (
    <div class="dashboard-container">
        <header class="dashboard-header">
            <h1>📊 Bảng Điều Khiển Thống Kê</h1>
            <div class="date-selector">
                <label for="timeframe">Chọn Khung Thời Gian:</label>
                <select id="timeframe">
                    <option value="7days">7 Ngày Qua</option>
                    <option value="30days" selected>30 Ngày Qua</option>
                    <option value="90days">90 Ngày Qua</option>
                    <option value="year">Năm Nay</option>
                </select>
            </div>
        </header>

        <section class="metrics-grid">
            
            <div class="metric-card revenue">
                <p class="card-title">Tổng Doanh Thu</p>
                <p class="card-value">125.000.000 VNĐ</p>
                <p class="card-trend up">▲ 15% so với tháng trước</p>
            </div>

            <div class="metric-card sales">
                <p class="card-title">Số Lượng Sách Bán</p>
                <p class="card-value">2.450 Cuốn</p>
                <p class="card-trend up">▲ 5% so với tháng trước</p>
            </div>

            <div class="metric-card orders">
                <p class="card-title">Đơn Hàng Mới</p>
                <p class="card-value">512 Đơn</p>
                <p class="card-trend down">▼ 2% so với tháng trước</p>
            </div>
            
            <div class="metric-card visitors">
                <p class="card-title">Lượt Truy Cập Trang</p>
                <p class="card-value">45.890 Lượt</p>
                <p class="card-trend up">▲ 20% so với tháng trước</p>
            </div>

        </section>

        <section class="charts-grid">
            
            <div class="chart-card large-card revenue-chart">
                <p class="card-title">Doanh Thu Theo Tuần</p>
                <div class="chart-placeholder">
                    [Biểu đồ đường: Thể hiện xu hướng doanh thu]
                </div>
            </div>

            <div class="chart-card category-chart">
                <p class="card-title">Top 5 Sách Bán Chạy</p>
                <ul class="top-list">
                    <li>1. Bí Mật Của Rừng Sâu (150 cuốn)</li>
                    <li>2. Lãnh Đạo Thế Kỷ 21 (120 cuốn)</li>
                    <li>3. Lịch Sử Thế Giới (95 cuốn)</li>
                    <li>4. Văn Học Hiện Đại (80 cuốn)</li>
                    <li>5. Tiểu Thuyết Tình Yêu (75 cuốn)</li>
                </ul>
            </div>
            
            <div class="chart-card category-chart">
                <p class="card-title">Phân Phối Doanh Thu Theo Thể Loại</p>
                <div class="chart-placeholder">
                    [Biểu đồ tròn: Tỉ lệ % theo Thể loại]
                </div>
            </div>

        </section>

    </div>
  );
}

export default Statistic;
