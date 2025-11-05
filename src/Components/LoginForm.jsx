import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./LoginForm.component.css";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8082/login",
        loginData
      );

      // Show success alert
      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: `Welcome back, ${response.data.name || "User"}!`,
        showConfirmButton: false,
        timer: 2000,
      });

      // Optionally, redirect to another page
      // window.location.href = "/home";
      setTimeout(() => {
        navigate("/login-home");
      }, 2000);
    } catch (error) {
      console.error("Login failed:", error);

      // Show error alert
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.response?.data?.message || "Invalid email or password",
      });
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Welcome Back 👋</h2>

        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={loginData.email}
            onChange={handleChange}
            required
          />
          <small>We'll never share your email with anyone else.</small>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={loginData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-check">
          <input type="checkbox" id="rememberMe" />
          <label htmlFor="rememberMe">Remember me</label>
        </div>

        <button type="submit" className="btn-submit">
          Sign In
        </button>

        <p className="signup-text">
          Don’t have an account? <a href="/register">Sign Up</a>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
