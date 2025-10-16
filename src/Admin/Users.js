import React, { useState, useEffect } from "react";
import { database } from "../firebase";
import { ref, onValue, push, set, remove, update } from "firebase/database";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null); // ✅ track editing user

  // ✅ Fetch users from Firebase
  useEffect(() => {
    const usersRef = ref(database, "users");
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const userList = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setUsers(userList);
      } else {
        setUsers([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  // ✅ Add or Update User
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;

    if (editId) {
      // ✅ Update existing user
      const userRef = ref(database, `users/${editId}`);
      update(userRef, newUser);
      setEditId(null);
    } else {
      // ✅ Add new user
      const usersRef = ref(database, "users");
      const newUserRef = push(usersRef);
      set(newUserRef, newUser);
    }

    setNewUser({ name: "", email: "" });
  };

  // ✅ Delete user
  const handleDelete = (id) => {
    const userRef = ref(database, `users/${id}`);
    remove(userRef);
  };

  // ✅ Start Editing
  const handleEdit = (user) => {
    setEditId(user.id);
    setNewUser({ name: user.name, email: user.email });
  };

  return (
    <>
      <style>{`
        .users-container {
          padding: 20px;
          font-family: 'Segoe UI', sans-serif;
          min-height: 100vh;
          background: linear-gradient(135deg, #89f7fe, #66a6ff);
          background-size: 400% 400%;
          animation: gradientBG 12s ease infinite;
        }

        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        h2 {
          text-align: center;
          color: #0d6efd;
          margin-bottom: 10px;
        }

        form {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 30px;
          justify-content: center;
        }

        form input {
          padding: 8px;
          border-radius: 4px;
          border: 1px solid #ccc;
          flex: 1 1 150px;
          transition: border-color 0.3s ease;
        }

        form input:focus {
          border-color: #0d6efd;
          outline: none;
        }

        form button {
          padding: 8px 16px;
          background-color: #0d6efd;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-weight: bold;
          cursor: pointer;
          transition: transform 0.2s ease, background-color 0.3s ease;
        }

        form button:hover {
          transform: scale(1.05);
          background-color: #084298;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 8px;
          overflow: hidden;
        }

        th, td {
          padding: 12px;
          text-align: left;
        }

        th {
          background: #f1f1f1;
        }

        tbody tr {
          background: linear-gradient(135deg, #a8edea, #fed6e3);
          transition: transform 0.3s, box-shadow 0.3s;
          opacity: 0;
          animation: fadeInUp 0.5s forwards;
        }

        tbody tr:hover {
          transform: translateY(-3px);
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .action-btn {
          color: white;
          border: none;
          border-radius: 4px;
          padding: 5px 10px;
          cursor: pointer;
          font-weight: bold;
          transition: transform 0.2s ease, background-color 0.3s ease;
          margin-right: 10px; /* ✅ space between buttons */
        }

        .edit-btn {
          background-color: #ffc107;
        }
        .edit-btn:hover {
          background-color: #e0a800;
          transform: scale(1.05);
        }

        .delete-btn {
          background-color: #dc3545;
        }
        .delete-btn:hover {
          background-color: #bb2d3b;
          transform: scale(1.05);
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="users-container">
        <h2>👥 Users</h2>

        {/* Add / Edit User Form */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={newUser.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={newUser.email}
            onChange={handleChange}
            required
          />
          <button type="submit">{editId ? "Update User" : "Add User"}</button>
        </form>

        {/* Users Table */}
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, index) => (
              <tr key={u.id} style={{ animationDelay: `${index * 0.1}s` }}>
                <td>{index + 1}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <button className="action-btn edit-btn" onClick={() => handleEdit(u)}>
                    Edit
                  </button>
                  <button className="action-btn delete-btn" onClick={() => handleDelete(u.id)}>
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
