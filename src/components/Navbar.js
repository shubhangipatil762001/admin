// src/components/Navbar.js
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar() {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // Map route paths to page names
  const pageNames = {
    "/admin": "Dashboard",
    "/admin/products": "Products",
    "/admin/orders": "Orders",
    "/admin/users": "Users",
    "/admin/categories": "Categories",
    "/admin/settings": "Settings",
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  useEffect(() => {
    document.body.className = darkMode ? "dark-mode" : "";
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <>
      <style>{`
        .navbar {
          height: 60px;
          background-color: skyblue; /* changed to sky blue */
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
          box-shadow: 0 1px 5px rgba(0,0,0,0.1);
        }
        .navbar-title {
          text-align: center;
          flex: 1;
          font-weight: bold;
          font-size: 20px;
        }
        .dark-mode-btn {
          padding: 8px 12px;
          border: none;
          border-radius: 4px;
          background-color: #343a40;
          color: #fff;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-weight: bold;
          transition: background-color 0.3s ease;
        }
        .dark-mode-btn:hover {
          background-color: #495057;
        }
        body.dark-mode {
          background-color: #121212;
          color: #f0f0f0;
        }
      `}</style>

      <div className="navbar">
        {/* empty div to align center title */}
        <div style={{ width: "120px" }}></div>

        <div className="navbar-title">
          {pageNames[location.pathname] || "Admin Panel"}
        </div>

        <button className="dark-mode-btn" onClick={toggleDarkMode}>
          {darkMode ? <FaSun /> : <FaMoon />} {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </>
  );
}
