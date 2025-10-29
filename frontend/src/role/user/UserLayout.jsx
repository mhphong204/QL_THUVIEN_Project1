import React from "react";
import { Outlet } from "react-router-dom"; 
import "./styles/UserLayout.css";
import Header from "./components/Header";


function UserLayout() {
  return (
    <div className="app-container">
      <Header />
        <div className="main-content">
          <Outlet />
        </div>
    </div>
  );
}

export default UserLayout;
