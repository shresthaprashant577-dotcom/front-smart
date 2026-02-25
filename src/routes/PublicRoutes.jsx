import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoutes = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Outlet />;

  return role === "ADMIN"
    ? <Navigate to="/admindashboard" replace />
    : <Navigate to="/dashboard" replace />;
};


export default PublicRoutes;
