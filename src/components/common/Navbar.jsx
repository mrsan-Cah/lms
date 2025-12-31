import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  // Internal CSS as JS objects
  const navStyle = {
    backgroundColor: "#2563EB", // blue-600
    color: "white",
    padding: "16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    marginLeft: "16px",
    cursor: "pointer",
  };

  const brandStyle = {
    fontSize: "1.25rem",
    fontWeight: "bold",
    textDecoration: "none",
    color: "white",
  };

  const hoverStyle = {
    textDecoration: "underline",
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={brandStyle}>EduPlatform</Link>

      <div>
        {!token && (
          <>
            <Link 
              to="/login" 
              style={linkStyle} 
              onMouseOver={e => e.target.style.textDecoration = "underline"}
              onMouseOut={e => e.target.style.textDecoration = "none"}
            >
              Login
            </Link>
            <Link 
              to="/register" 
              style={linkStyle} 
              onMouseOver={e => e.target.style.textDecoration = "underline"}
              onMouseOut={e => e.target.style.textDecoration = "none"}
            >
              Register
            </Link>
          </>
        )}
        {token && (
          <button 
            onClick={handleLogout} 
            style={{...linkStyle, background: "none", border: "none", padding: 0}}
            onMouseOver={e => e.style.textDecoration = "underline"}
            onMouseOut={e => e.style.textDecoration = "none"}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
