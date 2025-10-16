// src/Admin/Products.js
import React, { useState, useEffect } from "react";
import { FaMobileAlt } from "react-icons/fa";
import { database } from "../firebase";
import { ref, onValue, push, remove, update } from "firebase/database";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    offers: "",
    highlights: "",
    reviews: "",
  });
  const [editId, setEditId] = useState(null); // track which product is being edited

  // 🔹 Load products from Firebase in realtime
  useEffect(() => {
    const productsRef = ref(database, "products");
    onValue(productsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setProducts(
          Object.entries(data).map(([id, value]) => ({
            id,
            ...value,
          }))
        );
      } else {
        setProducts([]);
      }
    });
  }, []);

  // 🔹 Input change handler
  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  // 🔹 Add or Update product
  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    const productsRef = ref(database, "products");

    if (editId) {
      // update existing product
      const productRef = ref(database, `products/${editId}`);
      update(productRef, newProduct);
      setEditId(null);
    } else {
      // add new product
      push(productsRef, newProduct);
    }

    // reset form
    setNewProduct({
      name: "",
      price: "",
      offers: "",
      highlights: "",
      reviews: "",
    });
  };

  // 🔹 Delete product
  const handleDelete = (id) => {
    const productRef = ref(database, `products/${id}`);
    remove(productRef);
  };

  // 🔹 Edit product (fill form with data)
  const handleEdit = (product) => {
    setNewProduct({
      name: product.name,
      price: product.price,
      offers: product.offers || "",
      highlights: product.highlights || "",
      reviews: product.reviews || "",
    });
    setEditId(product.id);
  };

  return (
    <>
      <style>{`
        .products-container {
          padding: 20px;
          font-family: 'Segoe UI', sans-serif;
          min-height: 100vh;
          background: linear-gradient(-45deg, #ff9a9e, #fad0c4, #fbc2eb, #a18cd1);
          background-size: 400% 400%;
          animation: gradientBG 15s ease infinite;
        }

        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        h2 { color: #0d6efd; text-align: center; margin-bottom: 10px; }
        p { color: #555; text-align: center; margin-bottom: 20px; }

        form { margin-bottom: 30px; display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
        form input, form textarea { padding: 8px; flex: 1 1 150px; border-radius: 4px; border: 1px solid #ccc; }
        form textarea { min-height: 60px; resize: vertical; }
        form input:focus, form textarea:focus { border-color: #0d6efd; outline: none; }
        form button { padding: 8px 16px; border: none; border-radius: 4px; background-color: #0d6efd; color: #fff; font-weight: bold; cursor: pointer; }
        form button:hover { transform: scale(1.05); }

        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 12px; text-align: left; }
        th { background: #f1f1f1; }
        tbody tr { border-radius: 8px; }
        .edit-btn,.delete-btn {padding: 5px 10px;border-radius: 4px;border: none;cursor: pointer;font-weight: bold;margin-right: 10px;}
        .edit-btn {background-color: #7196ceff;color: #fff;}
        .delete-btn {background-color: #dc3545;color: #fff;}
        .edit-btn:hover,
        .delete-btn:hover {transform: scale(1.05);}
      `}</style>

      <div className="products-container">
        <h2>📱 Mobile Products</h2>
        <p>Manage all your mobile products here.</p>

        <form onSubmit={handleAddOrUpdate}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="price"
            placeholder="Price"
            value={newProduct.price}
            onChange={handleChange}
            required
          />
          <textarea
            name="offers"
            placeholder="Available Offers"
            value={newProduct.offers}
            onChange={handleChange}
          ></textarea>
          <textarea
            name="highlights"
            placeholder="Highlights"
            value={newProduct.highlights}
            onChange={handleChange}
          ></textarea>
          <textarea
            name="reviews"
            placeholder="Ratings & Reviews"
            value={newProduct.reviews}
            onChange={handleChange}
          ></textarea>

          <button type="submit">
            {editId ? "Update Product" : "Add Product"}
          </button>
        </form>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Offers</th>
              <th>Highlights</th>
              <th>Reviews</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, index) => (
              <tr key={p.id}>
                <td>{index + 1}</td>
                <td>
                  <FaMobileAlt style={{ marginRight: "5px" }} /> {p.name}
                </td>
                <td>{p.price}</td>
                <td style={{ whiteSpace: "pre-wrap" }}>{p.offers || "-"}</td>
                <td style={{ whiteSpace: "pre-wrap" }}>{p.highlights || "-"}</td>
                <td style={{ whiteSpace: "pre-wrap" }}>{p.reviews || "-"}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button className="edit-btn" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
