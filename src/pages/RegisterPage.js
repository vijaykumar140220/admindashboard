import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import * as yup from "yup";

import "./RegisterPage.css";

const validationSchema = yup.object({
  name: yup
    .string()
    .required("UserName is required")
    .min(5, "UserName must be minimum 5 letters")
    .matches(/^[A-Za-z ]+$/, "UserName should contain only letters"),

  email: yup
    .string()
    .required("Email is required")
    .email("Enter a valid email address")
    .matches(
      /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
      "Email must be lowercase and contain @ and .",
    ),

  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must contain at least 8 characters")
    .matches(/[A-Z]/, "Password must contain one uppercase letter")
    .matches(/[a-z]/, "Password must contain one lowercase letter")
    .matches(/[0-9]/, "Password must contain one number")
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain one special character",
    ),
  password: yup
    .string()
    .required("Password is required")
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
      "Password must contain minimum 8 characters, uppercase letter, lowercase letter, number, and special character",
    ),

  role: yup.string().required("Role is required"),
});

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
  });

  const [errors, setErrors] = useState({});

  const handleChange = async (e) => {
    let { name, value } = e.target;

    if (name === "email") {
      value = value.toLowerCase();
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    try {
      await validationSchema.validateAt(name, {
        ...formData,
        [name]: value,
      });

      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        [name]: error.message,
      }));
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await validationSchema.validate(formData, {
        abortEarly: false,
      });

      setErrors({});

      const res = await axios.post(
        "http://localhost:5000/auth/register",
        formData,
      );

      console.log(res.data);

      toast.success("Admin Registered Successfully");

      setTimeout(() => {
        navigate("/admin");
      }, 1500);
    } catch (err) {
      if (err.name === "ValidationError") {
        let validationErrors = {};

        err.inner.forEach((error) => {
          validationErrors[error.path] = error.message;
        });

        setErrors(validationErrors);

        return;
      }

      console.log(err);

      if (err.response) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Server Error");
      }
    }
  };

  const handleAdminPage = () => {
    navigate("/admin");
  };

  return (
    <div className="register-container">
      <Toaster position="top-center" />

      <div className="register-card">
        <h1 className="register-title">REGISTER</h1>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Enter UserName"
              className="register-input"
              value={formData.name}
              onChange={handleChange}
            />

            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              className="register-input"
              value={formData.email}
              onChange={handleChange}
            />

            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              className="register-input"
              value={formData.password}
              onChange={handleChange}
            />

            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          <div className="input-group">
            <select
              name="role"
              className="register-input"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>

          <button type="button" className="admin-btn" onClick={handleAdminPage}>
            Admin Page
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
