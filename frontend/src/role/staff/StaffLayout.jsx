import React from "react";
import { Outlet } from "react-router-dom"; 
import "./styles/StaffLayout.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function StaffLayout() {
  return (
    <div className="app-container">
      <Header />
      <div className="body-container">
        <Sidebar />
        <div className="main-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default StaffLayout;
