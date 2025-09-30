// Protectrouter.jsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children, adminOnly = false }) {
  const isLogged = localStorage.getItem("isLogged") === "true";
  const role = localStorage.getItem("role"); // "admin" or "user"
  const location = useLocation();

  // not logged in => to login
  if (!isLogged) {
    return <Navigate to="/login" replace />;
  }

  // if admin but trying to visit a non-admin path, force them back
  if (role === "admin" && !location.pathname.startsWith("/admin")) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  // if route is admin-only but user is not admin => to home
  if (adminOnly && role !== "admin") {
    return <Navigate to="/home" replace />;
  }

  return children;
}

export default ProtectedRoute;
