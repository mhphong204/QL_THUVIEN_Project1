import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// (thay bằng import component thực tế của bạn)
import StaffLayout from "../role/staff/StaffLayout";
import BookList from "../role/staff/pages/BookList";
import BorrowerList from "../role/staff/pages/BorrowerList";
import Statistics from "../role/staff/pages/Statistics";


import UserLayout from "../role/user/UserLayout";
import BookListU from "../role/user/pages/BookList";


import AdminLayout from "../role/admin/AdminLayout";
import DsSach from "../role/admin/components/DsSach";
import UserList from "../role/admin/components/UserList";
import PhieuMuon from "../role/admin/components/PhieuMuon";
import AddBook from "../role/admin/components/Addbook";
import AddPhieuMuon from "../role/admin/components/AddPhieuMuon";

import Profile from "../auth/Profile";

function AppRoutes({ role , onLogout }) {
  console.log("[AppRoutes] role=", role);

  // Nếu role không tồn tại: an toàn redirect về login
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Routes>
      {role === "Admin" && (
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="books" element={<DsSach />} />
          <Route path="borrowers" element={<PhieuMuon />} />
          <Route path="stats" element={<Statistics />} />
          <Route path="userlist" element={<UserList />} />
          <Route path="profile" element={<Profile onLogout={onLogout}/>} />
          <Route path="addbook" element={<AddBook/>} />
          <Route path="addphieumuon" element={<AddPhieuMuon/>} />
        </Route>
      )}

      {role === "Staff" && (
        <Route path="/staff" element={<StaffLayout />}>
          <Route index element={<BookList />} />
          <Route path="books" element={<BookList />} />
          <Route path="borrowers" element={<BorrowerList />} />
          <Route path="profile" element={<Profile onLogout={onLogout}/>} />
        </Route>
      )}

      {role === "User" && (
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<BookListU />} />
          <Route path="profile" element={<Profile onLogout={onLogout}/>} />
        </Route>
      )}

      {/* mặc định: khi đã login nhưng path root hoặc khác -> đưa về root của role */}
      <Route path="/" element={<Navigate to={`/${role}`} replace />} />
      <Route path="*" element={<Navigate to={`/${role}`} replace />} />
    </Routes>
  );
}

export default AppRoutes;
