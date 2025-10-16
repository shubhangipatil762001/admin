// src/Admin/Brand.js
import React, { useEffect, useState } from "react";
import { ref, onValue, push, set } from "firebase/database";
import { database } from "../firebase"; // ✅ Import Firebase config
import "bootstrap/dist/css/bootstrap.min.css";

export default function Brand() {
  const [brands, setBrands] = useState([]);
  const [brandName, setBrandName] = useState("");
  const [file, setFile] = useState(null); // file input
  const [loading, setLoading] = useState(false);

  // Fetch all brands from Realtime DB
  useEffect(() => {
    const brandRef = ref(database, "brands");
    onValue(brandRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const brandArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setBrands(brandArray);
      } else {
        setBrands([]);
      }
    });
  }, []);

  // Convert image file to Base64
  const getBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  // Add new brand to Firebase
  const handleAddBrand = async (e) => {
    e.preventDefault();
    if (!brandName || !file) {
      alert("Please enter brand name and select an image.");
      return;
    }

    setLoading(true);
    try {
      const imageBase64 = await getBase64(file);

      const brandRef = ref(database, "brands");
      const newBrandRef = push(brandRef);
      await set(newBrandRef, {
        name: brandName,
        image: imageBase64,
      });

      setBrandName("");
      setFile(null);
      alert("✅ Brand added successfully!");
    } catch (error) {
      console.error("Error adding brand:", error);
      alert("❌ Failed to add brand. Please try again.");
    }
    setLoading(false);
  };

  const styles = {
    page: {
      padding: "40px",
      background: "linear-gradient(to right, #c2e9fb, #e0c3fc)",
      minHeight: "100vh",
      fontFamily: "'Segoe UI', sans-serif",
    },
    title: {
      textAlign: "center",
      color: "#0d6efd",
      marginBottom: "40px",
      fontWeight: "bold",
    },
    formContainer: {
      background: "white",
      borderRadius: "15px",
      padding: "20px",
      marginBottom: "40px",
      width: "100%",
      maxWidth: "500px",
      marginLeft: "auto",
      marginRight: "auto",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
    input: { marginBottom: "15px" },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "25px",
      justifyItems: "center",
    },
    card: {
      background: "white",
      borderRadius: "15px",
      padding: "20px",
      width: "220px",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    image: {
      height: "80px",
      objectFit: "contain",
      marginBottom: "10px",
    },
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>🏷️ Brand Management</h2>

      {/* Add Brand Form */}
      <div style={styles.formContainer}>
        <form onSubmit={handleAddBrand}>
          <div className="mb-3">
            <label className="form-label fw-bold">Brand Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter brand name"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              style={styles.input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Brand Image</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              style={styles.input}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Brand"}
          </button>
        </form>
      </div>

      {/* Display Brand Cards */}
      {brands.length === 0 ? (
        <p style={{ textAlign: "center", color: "#555" }}>No brands found.</p>
      ) : (
        <div style={styles.grid}>
          {brands.map((brand) => (
            <div
              key={brand.id}
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
              }}
            >
              <img src={brand.image} alt={brand.name} style={styles.image} />
              <h5>{brand.name}</h5>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
