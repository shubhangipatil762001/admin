// src/App.js
import React, { useState, useEffect } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

// Pages

import Login from "./Login";
import Dashboard from "./Admin/ Dashboard";
import Products from "./Admin/Products";
import Orders from "./Admin/Orders";
import Users from "./Admin/Users";
import Categories from "./Admin/ Categories";
import Brand from "./Admin/Brand";
import AdminLayout from "./Admin/AdminLayout";
import Mobile from "./Admin/Mobiles";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Persist login
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Login setIsLoggedIn={setIsLoggedIn} />,
    },
    {
      path: "/admin",
      element: isLoggedIn ? <AdminLayout /> : <Navigate to="/" replace />,
      children: [
        { index: true, element: <Dashboard /> }, // default Dashboard on /admin
        { path: "products", element: <Products /> },
        { path: "orders", element: <Orders /> },
        { path: "users", element: <Users /> },
        { path: "categories", element: <Categories /> },
        { path: "brand", element: <Brand /> },
        { path: "mobiles", element: <Mobile /> },
      ],
    },
    {
      path: "*",
      element: <Navigate to="/" replace />,
    },
  ]);

  return <RouterProvider router={router} />;
}
