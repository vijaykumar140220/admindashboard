import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import * as yup from "yup";
import "bootstrap/dist/css/bootstrap.min.css";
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

  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password"), null], "Passwords do not match"),

  role: yup.string().required("Role is required"),
});

const RegisterPage = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "admin",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === "email") {
      value = value.toLowerCase();
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    try {
      await validationSchema.validate(formData, {
        abortEarly: false,
      });

      setErrors({});
      setIsSubmitting(true);

      const { confirmPassword, ...submitData } = formData;

      const loadToast = toast.loading("Processing registration...");

      const res = await axios.post(
        "http://localhost:5000/auth/register",
        submitData,
      );

      toast.dismiss(loadToast);
      console.log(res.data);
      
      navigate("/admin");

    } catch (err) {
      setIsSubmitting(false);
      toast.dismiss();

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
        toast.error(err.response.data.message || "Registration Failed");
      } else {
        toast.error("Server Error");
      }
    }
  };

  return (
    <div className="register-wrapper min-vh-100 d-flex align-items-center justify-content-center" style={{ background: "#f3f4f6" }}>
      <Toaster position="top-center" />

      <div className="card shadow-lg border-0 rounded-4" style={{ width: "100%", maxWidth: "500px", background: "#ffffff" }}>
        <div className="card-body p-5">
          
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary tracking-wide">CREATE AN ACCOUNT</h2>
          </div>

          <form onSubmit={handleRegister}>
            
            <div className="mb-3">
              <label className="form-label fw-semibold small text-secondary">Username</label>
              <input
                type="text"
                name="name"
                placeholder="Enter UserName"
                className={`form-control form-control-lg ${errors.name ? 'is-invalid' : ''}`}
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold small text-secondary">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`}
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold small text-secondary">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
                value={formData.password}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold small text-secondary">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Retype Password"
                className={`form-control form-control-lg ${errors.confirmPassword ? 'is-invalid' : ''}`}
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold small text-secondary">System Role</label>
              <select
                name="role"
                className="form-select form-select-lg"
                value={formData.role}
                onChange={handleChange}
                disabled={isSubmitting}
              >
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>

            <div className="d-grid gap-2 pt-2">
              <button 
                type="submit" 
                className="btn btn-primary btn-lg fw-bold rounded-3 shadow-sm py-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Registering..." : "Register"}
              </button>
              <button 
                type="button" 
                className="btn btn-outline-secondary fw-semibold rounded-3 py-2" 
                onClick={() => navigate("/admin")}
                disabled={isSubmitting}
              >
                Go to Admin Page
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;