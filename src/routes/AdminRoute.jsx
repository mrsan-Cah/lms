import React from "react";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const role = localStorage.getItem("role"); // store role after login
  return role === "admin" ? children : <Navigate to="/login" />;
};

export default AdminRoute;
