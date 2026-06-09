import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import * as Yup from "yup";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    username: "",
    password: "",
  });


  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .required("UserName should contain only valid letters")
      .matches(/^[A-Za-z]+$/, "UserName should contain only valid letters")
      .oneOf(["cdac"], "UserName should contain only valid letters"),
    password: Yup.string()
      .required("Password must contain one special character")
      .oneOf(["cdac"], "Password must contain one special character"),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await validationSchema.validate(formData, { abortEarly: false });
      setErrors({ username: "", password: "" });

      toast.success("Login Successful!");
      localStorage.setItem("isLoggedIn", "true");

      setTimeout(() => {
        navigate("/register");
      }, 1000);

    } catch (validationErrors) {
      const newErrors = { username: "", password: "" };
      
      validationErrors.inner.forEach((error) => {
        if (error.path) {
          newErrors[error.path] = error.message;
        }
      });
      setErrors(newErrors);
    }
  };

  return (
    <div className="login-container">
      <Toaster position="top-right" reverseOrder={false} />

      <div className="login-card">
        <h1 className="login-title">ADMIN LOGIN</h1>

        <form onSubmit={handleLogin} noValidate>
          
          <div className="form-group">
            <label className="login-label">Username</label>
            <div className={`input-wrapper ${errors.username ? "input-error" : ""}`}>
              <input
                type="text"
                name="username"
                placeholder="Enter UserName"
                className="login-input"
                value={formData.username}
                onChange={handleChange}
                required
              />
              {errors.username && <span className="error-icon">!</span>}
            </div>
            {errors.username && <p className="error-text">{errors.username}</p>}
          </div>

          <div className="form-group">
            <label className="login-label">Password</label>
            <div className={`input-wrapper ${errors.password ? "input-error" : ""}`}>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                className="login-input"
                value={formData.password}
                onChange={handleChange}
                required
              />
              {errors.password && <span className="error-icon">!</span>}
            </div>
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;