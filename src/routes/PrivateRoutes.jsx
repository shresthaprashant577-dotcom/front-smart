// PrivateRoutes.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoutes = ({ allowedRoles, noHeader }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // If user tries to access something not allowed
    if (role === "ADMIN") {
      return <Navigate to="/admindashboard"  />;
    } else {
      return <Navigate to="/dashboard"  />;
    }
  }

  return <Outlet />;
};

export default PrivateRoutes;
