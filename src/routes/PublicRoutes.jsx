import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const PublicRoutes = () => {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const publicPaths = new Set(["/login", "/register", "/auth/forgot-password"]);

  if (!token || publicPaths.has(location.pathname)) return <Outlet />;

  return role === "ADMIN"
    ? <Navigate to="/admindashboard" replace />
    : <Navigate to="/dashboard" replace />;
};


export default PublicRoutes;
