import React from "react";
import { FaUserCircle, FaHome, FaCheckCircle } from "react-icons/fa";

const LoginHome = () => {
  return (
    <div className="container text-center mt-5">
      <FaCheckCircle size={80} className="text-success mb-3" />
      <h1>Welcome Back!</h1>
      <p className="lead">
        You have successfully logged in. Explore your dashboard and enjoy your experience.
      </p>

      <div className="d-flex justify-content-center mt-4 gap-4">
        <a href="/" className="btn btn-primary d-flex align-items-center">
          <FaHome className="me-2" /> Home
        </a>
        <a href="/profile" className="btn btn-secondary d-flex align-items-center">
          <FaUserCircle className="me-2" /> Profile
        </a>
      </div>
    </div>
  );
};

export default LoginHome;
