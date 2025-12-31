import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(form);
      localStorage.setItem("role", data.role);
      if (data.role === "admin") navigate("/admin/dashboard");
      else if (data.role === "instructor") navigate("/instructor/dashboard");
      else navigate("/student/dashboard");
    } catch (err) {
      alert("Login failed. Check credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="form-container">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="input-field"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="input-field"
            required
          />
          <button type="submit" className="login-btn">Login</button>
        </form>
        <p className="signup-text">
          Don't have an account? <a href="/register">Sign Up</a>
        </p>

        {/* Internal CSS */}
        <style jsx="true">{`
          .login-card {
            width: 100%;
            max-width: 400px;
            margin: 0 auto; /* ensures centering */
            background: #ffffff;
            border-radius: 25px;
            padding: 40px 30px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            border-top: 8px solid #1d4ed8;
            transition: transform 0.3s ease;
          }

          .login-card:hover {
            transform: scale(1.02);
          }

          h2 {
            font-size: 2rem;
            font-weight: 700;
            color: #1d4ed8;
            text-align: center;
            margin-bottom: 30px;
          }

          .form-container {
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          .input-field {
            padding: 12px 15px;
            border: 1px solid #cbd5e1;
            border-radius: 15px;
            font-size: 1rem;
            transition: 0.3s;
          }

          .input-field:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
          }

          .login-btn {
            background: linear-gradient(90deg, #3b82f6, #6366f1);
            color: #ffffff;
            font-weight: 600;
            padding: 12px;
            border-radius: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .login-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 15px rgba(99, 102, 241, 0.5);
          }

          .signup-text {
            text-align: center;
            margin-top: 20px;
            color: #64748b;
          }

          .signup-text a {
            color: #3b82f6;
            font-weight: 600;
            text-decoration: underline;
          }

          @media (max-width: 640px) {
            .login-card {
              padding: 30px 20px;
            }

            h2 {
              font-size: 1.75rem;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
