// src/Admin/Orders.js
import React, { useState, useEffect } from "react";
import { ref, onValue, push, set, remove, update } from "firebase/database";
import { database } from "../firebase"; // ✅ Make sure this path is correct

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [newOrder, setNewOrder] = useState({
    product: "",
    customer: "",
    status: "",
  });
  const [editId, setEditId] = useState(null); // 🟡 Track the order being edited

  // ✅ Fetch orders from Firebase Realtime Database
  useEffect(() => {
    const ordersRef = ref(database, "orders");
    const unsubscribe = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const loadedOrders = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setOrders(loadedOrders);
      } else {
        setOrders([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // ✅ Handle input change
  const handleChange = (e) => {
    setNewOrder({ ...newOrder, [e.target.name]: e.target.value });
  };

  // ✅ Add or Update order
  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    if (!newOrder.product || !newOrder.customer || !newOrder.status) return;

    const ordersRef = ref(database, "orders");

    if (editId) {
      // 🔹 Update existing order
      const orderRef = ref(database, `orders/${editId}`);
      update(orderRef, newOrder);
      setEditId(null);
    } else {
      // 🔹 Add new order
      const newOrderRef = push(ordersRef);
      set(newOrderRef, newOrder);
    }

    // Reset form
    setNewOrder({ product: "", customer: "", status: "" });
  };

  // ✅ Edit order (fill the form)
  const handleEdit = (order) => {
    setNewOrder({
      product: order.product,
      customer: order.customer,
      status: order.status,
    });
    setEditId(order.id);
  };

  // ✅ Delete order
  const handleDelete = (id) => {
    const orderRef = ref(database, `orders/${id}`);
    remove(orderRef);
  };

  return (
    <>
      <style>{`
        .orders-container {
          padding: 20px;
          font-family: 'Segoe UI', sans-serif;
          min-height: 100vh;
          background: linear-gradient(135deg, #bdc3c7, #8f60a3ff);
          background-size: 400% 400%;
          animation: gradientBG 15s ease infinite;
        }
        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        h2 { text-align: center; color: #fff; margin-bottom: 20px; }

        form {
          display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 30px;
          justify-content: center; background: rgba(255,255,255,0.15);
          backdrop-filter: blur(8px); border-radius: 12px; padding: 15px 20px;
        }
        form input, form select {
          padding: 8px; border-radius: 4px; border: 1px solid #ccc;
          flex: 1 1 150px;
        }
        form button {
          padding: 8px 16px; background-color: #0d6efd; color: #fff;
          border: none; border-radius: 4px; cursor: pointer; font-weight: bold;
        }
        form button:hover { transform: scale(1.05); }

        table {
          width: 100%; border-collapse: collapse;
          background: rgba(255,255,255,0.2); backdrop-filter: blur(6px);
          border-radius: 12px; overflow: hidden;
        }
        th, td { padding: 12px; text-align: left; color: #fff; }
        th { background: rgba(0,0,0,0.25); }

        .action-btn {
          padding: 6px 12px;
          border-radius: 5px;
          border: none;
          cursor: pointer;
          font-weight: bold;
          margin-right: 10px;
        }
        .edit-btn { background-color: #7196ceff; color: white; }
        .delete-btn { background-color: #dc3545; color: white; }
        .edit-btn:hover, .delete-btn:hover { transform: scale(1.05); }
      `}</style>

      <div className="orders-container">
        <h2>📦 Orders (Realtime)</h2>

        {/* 🟢 Add / Update Order Form */}
        <form onSubmit={handleAddOrUpdate}>
          <input
            type="text"
            name="product"
            placeholder="Product Name"
            value={newOrder.product}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="customer"
            placeholder="Customer Name"
            value={newOrder.customer}
            onChange={handleChange}
            required
          />
          <select
            name="status"
            value={newOrder.status}
            onChange={handleChange}
            required
          >
            <option value="">Select Status</option>
            <option value="Pending">Pending</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <button type="submit">
            {editId ? "Update Order" : "Add Order"}
          </button>
        </form>

        {/* 🟣 Orders Table */}
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr key={order.id}>
                <td>{i + 1}</td>
                <td>{order.product}</td>
                <td>{order.customer}</td>
                <td>{order.status}</td>
                <td>
                  <button
                    className="action-btn edit-btn"
                    onClick={() => handleEdit(order)}
                  >
                    Edit
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => handleDelete(order.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
