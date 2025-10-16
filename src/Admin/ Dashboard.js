// src/Admin/Dashboard.js
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2
import { FaMobileAlt, FaShoppingCart, FaUsers, FaChartLine } from "react-icons/fa";

export default function Dashboard() {
  const location = useLocation();

  useEffect(() => {
    // ✅ Show SweetAlert popup only when message is passed
    if (location.state?.message) {
      Swal.fire({
        title: "✅ Login Successful!",
        text: location.state.message,
        icon: "success",
        confirmButtonColor: "#0d6efd",
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
    }
  }, [location]);

  return (
    <>
      <style>{`
        /* Animated gradient background for the dashboard */
        .dashboard-container {
          padding: 20px;
          font-family: 'Segoe UI', sans-serif;
          min-height: 100vh;
          background: linear-gradient(-45deg, #a1c4fd, #c2e9fb, #e0c3fc, #fbc2eb);
          background-size: 400% 400%;
          animation: gradientBG 15s ease infinite;
        }

        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .dashboard-title {
          text-align: center;
          margin-bottom: 10px;
          font-size: 2rem;
          color: #0d6efd;
        }

        .dashboard-subtitle {
          text-align: center;
          margin-bottom: 40px;
          color: #555;
        }

        .cards-container, .weekly-report-container {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
        }

        .card {
          background: linear-gradient(-45deg, #a1c4fd, #c2e9fb, #e0c3fc, #fbc2eb);
          background-size: 400% 400%;
          animation: cardGradient 10s ease infinite;
          padding: 30px 20px;
          border-radius: 15px;
          flex: 1 1 200px;
          max-width: 300px;
          text-align: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
        }

        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        @keyframes cardGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .card svg {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
          100% { transform: translateY(0); }
        }

        .card h4 {
          margin-top: 15px;
          margin-bottom: 10px;
          font-size: 1.2rem;
        }

        .card p {
          font-size: 1.5rem;
          font-weight: bold;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }

        /* Weekly report styling */
        .weekly-report-container .card {
          max-width: 350px;
        }

        .weekly-report-title {
          text-align: center;
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 10px;
          color: #0d6efd;
        }

        .weekly-report-item {
          display: flex;
          justify-content: space-between;
          margin: 8px 0;
          font-weight: bold;
          color: #333;
        }
      `}</style>

      <div className="dashboard-container">
        <h2 className="dashboard-title">📊 Admin Dashboard</h2>
        <p className="dashboard-subtitle">Welcome to the Mobile Store Admin Panel</p>

        <div className="cards-container">
          {/* Total Products Card */}
          <div className="card">
            <FaMobileAlt size={40} color="#0d6efd" />
            <h4>Total Products</h4>
            <p style={{ color: "#0d6efd" }}>25</p>
          </div>

          {/* Total Orders Card */}
          <div className="card">
            <FaShoppingCart size={40} color="#ffc107" />
            <h4>Total Orders</h4>
            <p style={{ color: "#856404" }}>15</p>
          </div>

          {/* Total Users Card */}
          <div className="card">
            <FaUsers size={40} color="#198754" />
            <h4>Total Users</h4>
            <p style={{ color: "#198754" }}>10</p>
          </div>
        </div>

        {/* Weekly Report Section */}
        <h3 className="weekly-report-title" style={{ marginTop: "50px" }}>📈 Weekly Report</h3>
        <div className="weekly-report-container">
          <div className="card">
            <div className="weekly-report-item">
              <span>New Products</span>
              <span>5</span>
            </div>
            <div className="weekly-report-item">
              <span>New Orders</span>
              <span>8</span>
            </div>
            <div className="weekly-report-item">
              <span>New Users</span>
              <span>3</span>
            </div>
            <div className="weekly-report-item">
              <span>Revenue</span>
              <span>₹12,000</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
