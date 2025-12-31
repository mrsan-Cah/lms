import React from "react";
import { Navigate } from "react-router-dom";

const InstructorRoute = ({ children }) => {
  const role = localStorage.getItem("role");
  return role === "instructor" ? children : <Navigate to="/login" />;
};

export default InstructorRoute;
