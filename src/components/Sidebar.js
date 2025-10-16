// src/components/Sidebar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTachometerAlt, FaBoxOpen, FaShoppingCart, FaUsers, FaTags, FaCog, FaSignOutAlt, FaMobileAlt } from "react-icons/fa";

// ... inside the component

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <>
      <style>{`
        .sidebar {
          width: 200px;
          background-color: #343a40;
          color: #fff;
          min-height: 100vh;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .sidebar h3 {
          margin-bottom: 20px;
        }
        .sidebar ul {
          list-style: none;
          padding-left: 0;
        }
        .sidebar ul li {
          margin-bottom: 15px;
          display: flex;
          align-items: center;
        }
        .sidebar ul li a {
          color: #fff;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sidebar ul li a:hover {
          text-decoration: underline;
        }
        .logout-btn {
          margin-top: 20px;
          padding: 10px;
          background-color: #ff4d4f;
          border: none;
          border-radius: 4px;
          color: #fff;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: center;
          transition: background-color 0.3s ease;
        }
        .logout-btn:hover {
          background-color: #d9363e;
        }
      `}</style>

      <div className="sidebar">
        <div>
          <h3>Admin Panel</h3>
          <ul>
            <li><Link to="/admin"><FaTachometerAlt /> Dashboard</Link></li><br />
            <li><Link to="/admin/products"><FaBoxOpen /> Products</Link></li><br />
            <li><Link to="/admin/orders"><FaShoppingCart /> Orders</Link></li><br />
            <li><Link to="/admin/users"><FaUsers /> Users</Link></li><br />
            <li><Link to="/admin/categories"><FaTags /> Categories</Link></li><br />
            <li><Link to="/admin/brand"><FaTags /> Brand</Link></li><br />
            <li><Link to="/admin/mobiles"><FaMobileAlt /> Mobile</Link></li> 
          </ul>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </>
  );
}
