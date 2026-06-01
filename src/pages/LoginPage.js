import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      formData.username === "cdac" &&
      formData.password === "cdac"
    ) {
      toast.success("Login Successful!");

      localStorage.setItem("isLoggedIn", "true");

      setTimeout(() => {
        navigate("/register");
      }, 1000);
    } else {
      toast.error("Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">
      <Toaster
        position="top-right"
        reverseOrder={false}
      />

      <div className="login-card">
        <h1 className="login-title">Admin Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            className="login-input"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="login-input"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;