// src/Admin/Mobile.js
import React, { useEffect, useState } from "react";
import { ref, onValue, push, set } from "firebase/database";
import { database } from "../firebase";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Mobile() {
  const [mobiles, setMobiles] = useState([]);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch mobiles from Firebase Realtime Database
  useEffect(() => {
    const mobileRef = ref(database, "mobiles");
    onValue(mobileRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const mobileArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setMobiles(mobileArray);
      } else {
        setMobiles([]);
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

  // Add new mobile
  const handleAddMobile = async (e) => {
    e.preventDefault();
    if (!name || !brand || !price || !file) {
      alert("Please fill all fields and select an image.");
      return;
    }

    setLoading(true);
    try {
      const imageBase64 = await getBase64(file);

      // Save mobile info in Realtime Database
      const mobileRefDB = ref(database, "mobiles");
      const newMobileRef = push(mobileRefDB);
      await set(newMobileRef, {
        name,
        brand,
        price,
        image: imageBase64,
      });

      // Reset form
      setName("");
      setBrand("");
      setPrice("");
      setFile(null);
      alert("✅ Mobile added successfully!");
    } catch (error) {
      console.error("Error adding mobile:", error);
      alert("❌ Failed to add mobile. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: { padding: "40px", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif", background: "linear-gradient(to right, #f0f2f0, #000c40)" },
    title: { textAlign: "center", color: "#0d6efd", marginBottom: "40px", fontWeight: "bold" },
    formContainer: { background: "white", borderRadius: "15px", padding: "20px", marginBottom: "40px", width: "100%", maxWidth: "500px", marginLeft: "auto", marginRight: "auto", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" },
    input: { marginBottom: "15px" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px", justifyItems: "center" },
    card: { background: "white", borderRadius: "15px", padding: "20px", width: "220px", textAlign: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", transition: "transform 0.2s, box-shadow 0.2s" },
    image: { height: "100px", objectFit: "contain", marginBottom: "10px" },
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>📱 Mobile Management</h2>

      {/* Form to add mobile */}
      <div style={styles.formContainer}>
        <form onSubmit={handleAddMobile}>
          <div className="mb-3">
            <label className="form-label fw-bold">Mobile Name</label>
            <input type="text" className="form-control" placeholder="Enter mobile name" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Brand</label>
            <input type="text" className="form-control" placeholder="Enter brand name" value={brand} onChange={(e) => setBrand(e.target.value)} style={styles.input} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Price (₹)</label>
            <input type="number" className="form-control" placeholder="Enter price" value={price} onChange={(e) => setPrice(e.target.value)} style={styles.input} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Mobile Image</label>
            <input type="file" className="form-control" accept="image/*" onChange={(e) => setFile(e.target.files[0])} style={styles.input} />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Adding..." : "Add Mobile"}
          </button>
        </form>
      </div>

      {/* Display mobiles */}
      {mobiles.length === 0 ? (
        <p style={{ textAlign: "center", color: "#fff" }}>No mobiles found.</p>
      ) : (
        <div style={styles.grid}>
          {mobiles.map((mobile) => (
            <div key={mobile.id} style={styles.card} onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)"; }}>
              <img src={mobile.image} alt={mobile.name} style={styles.image} />
              <h5>{mobile.name}</h5>
              <p>{mobile.brand}</p>
              <p>₹{mobile.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
