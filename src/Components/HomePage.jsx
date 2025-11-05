import React from "react";
import { FaUserPlus, FaSignInAlt, FaRocket } from "react-icons/fa";

const HomePage = () => {
  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">Welcome to ClickNest🌟</h1>
      <p className="lead mb-5">
        Empowering you to manage your account easily and securely.
      </p>

      <div className="row justify-content-center">
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <FaSignInAlt size={50} className="mb-3 text-primary" />
              <h5 className="card-title">Login</h5>
              <p className="card-text">Access your account and get started instantly.</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <FaUserPlus size={50} className="mb-3 text-success" />
              <h5 className="card-title">Register</h5>
              <p className="card-text">Create a new account to join our growing community.</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <FaRocket size={50} className="mb-3 text-warning" />
              <h5 className="card-title">Explore</h5>
              <p className="card-text">Discover features and take your experience to the next level.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

