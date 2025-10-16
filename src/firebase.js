// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAocIonmKXnGxIfQDbY9QGoliz_iQ-lq-4",
  authDomain: "prerana-2f48c.firebaseapp.com",
  databaseURL: "https://prerana-2f48c-default-rtdb.firebaseio.com",
  projectId: "prerana-2f48c",
  storageBucket: "prerana-2f48c.firebasestorage.app",
  messagingSenderId: "297741036929",
  appId: "1:297741036929:web:6c1c8a319d9cb232e5cc80",
  measurementId: "G-NNQ8G0M5QV"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// Optional — you can remove this if analytics is not needed
const analytics = getAnalytics(app);

// ✅ Initialize Realtime Database
const database = getDatabase(app);

// ✅ Export database for use in other files
export { database };
