import { Routes, Route, useNavigate, Navigate } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Login from "./auth/Login";
import About from "./auth/About";
import Register from "./auth/Register";
import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    setUser(savedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    const path = window.location.pathname;
    if (!user) return;
    if (path === "/" || path === "/login") {
      if (user.role === "Admin") navigate("/admin");
      else if (user.role === "Staff") navigate("/staff");
      else if (user.role === "User") navigate("/user");
    }
  }, [user, navigate]);

  return (
    <Routes>
      {/* ✅ Chưa đăng nhập: cho xem About + Login + Register */}
      {!user ? (
        <>
          <Route path="/about" element={<About />} />
          <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to={`/${user.role}`} replace />}/>
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="*" element={<Navigate to="/about" replace />} />
        </>
      ) : (
        /* ✅ Đã đăng nhập: điều hướng vào routes theo role */
        <Route
          path="/*"
          element={<AppRoutes role={user.role} onLogout={handleLogout} />}
        />
      )}
    </Routes>
  );
}

export default App;
