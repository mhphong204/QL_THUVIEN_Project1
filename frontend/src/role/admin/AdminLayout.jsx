import React from "react";
import { Outlet } from "react-router-dom"; 
//import "./styles/AdminLayout.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";


function AdminLayout() {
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
export default AdminLayout;
