import React, { useState, useEffect } from "react";
import { database } from "../firebase";
import { ref, onValue, push, set, remove, update } from "firebase/database";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [editId, setEditId] = useState(null); // ✅ track editing category

  // ✅ Load categories from Firebase
  useEffect(() => {
    const categoriesRef = ref(database, "categories");
    const unsubscribe = onValue(categoriesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const categoryList = Object.keys(data).map((key) => ({
          id: key,
          name: data[key].name,
        }));
        setCategories(categoryList);
      } else {
        setCategories([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // ✅ Add or Update Category
  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    const trimmed = newCategory.trim();
    if (!trimmed) return;

    // Prevent duplicates (only if adding new)
    if (!editId && categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      alert("Category already exists!");
      return;
    }

    if (editId) {
      // ✅ Update existing category
      const categoryRef = ref(database, `categories/${editId}`);
      update(categoryRef, { name: trimmed });
      setEditId(null);
    } else {
      // ✅ Add new category
      const categoriesRef = ref(database, "categories");
      const newRef = push(categoriesRef);
      set(newRef, { name: trimmed });
    }

    setNewCategory("");
  };

  // ✅ Start editing
  const handleEdit = (category) => {
    setEditId(category.id);
    setNewCategory(category.name);
  };

  // ✅ Cancel editing
  const handleCancelEdit = () => {
    setEditId(null);
    setNewCategory("");
  };

  // ✅ Delete category
  const handleDelete = (id) => {
    const categoryRef = ref(database, `categories/${id}`);
    remove(categoryRef);
  };

  return (
    <>
      <style>{`
        .categories-container {
          padding: 20px;
          font-family: 'Segoe UI', sans-serif;
          min-height: 100vh;
          background: linear-gradient(135deg, #f6d365, #fda085);
          background-size: 400% 400%;
          animation: gradientBG 12s ease infinite;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        h2 {
          text-align: center;
          color: #0d6efd;
          margin-bottom: 20px;
        }

        form {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 30px;
          width: 100%;
          max-width: 400px;
        }

        form input {
          padding: 8px 10px;
          border-radius: 4px;
          border: 1px solid #ccc;
          flex: 1;
          transition: border-color 0.3s ease;
        }

        form input:focus {
          border-color: #0d6efd;
          outline: none;
        }

        form button {
          padding: 8px 16px;
          background-color: #0d6efd;
          color: white;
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

        ul {
          list-style: none;
          padding: 0;
          max-width: 400px;
          width: 100%;
        }

        li {
          background: linear-gradient(135deg, #ffecd2, #fcb69f);
          margin-bottom: 10px;
          padding: 10px 15px;
          border-radius: 6px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 500;
          animation: fadeInUp 0.5s ease forwards;
        }

        .actions {
          display: flex;
          gap: 10px;
        }

        .edit-btn, .delete-btn, .cancel-btn {
          border: none;
          border-radius: 4px;
          padding: 5px 10px;
          cursor: pointer;
          font-weight: bold;
          color: white;
          transition: transform 0.2s ease, background-color 0.3s ease;
        }

        .edit-btn {
          background-color: #ffc107;
        }

        .edit-btn:hover {
          background-color: #e0a800;
          transform: scale(1.05);
        }

        .cancel-btn {
          background-color: #6c757d;
        }

        .cancel-btn:hover {
          background-color: #5a6268;
          transform: scale(1.05);
        }

        .delete-btn {
          background-color: #dc3545;
        }

        .delete-btn:hover {
          background-color: #b02a37;
          transform: scale(1.05);
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="categories-container">
        <h2>🏷️ Categories</h2>

        {/* Add / Edit Category Form */}
        <form onSubmit={handleAddOrUpdate}>
          <input
            type="text"
            placeholder="Enter category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button type="submit">{editId ? "Update" : "Add"}</button>
          {editId && (
            <button type="button" className="cancel-btn" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </form>

        {/* Categories List */}
        <ul>
          {categories.map((c, index) => (
            <li key={c.id} style={{ animationDelay: `${index * 0.1}s` }}>
              {c.name}
              <div className="actions">
                <button className="edit-btn" onClick={() => handleEdit(c)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(c.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
