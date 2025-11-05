import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaSignInAlt, FaUserPlus, FaHome, FaClock } from "react-icons/fa";
import { useState, useEffect } from "react";

const Header = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer); // cleanup
  }, []);

  const formattedTime = currentTime.toLocaleTimeString(); // HH:MM:SS AM/PM
  const formattedDate = currentTime.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }); // 01 November 2025

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <FaHome className="me-2" /> ClickNest
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center" to="/login">
                <FaSignInAlt className="me-1" /> Login
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center" to="/register">
                <FaUserPlus className="me-1" /> Register
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Clock & Date Bar */}
   <div
  className="text-white px-3 py-1 d-flex justify-content-end align-items-center"
  style={{ backgroundColor: "#007bff" }} // exact Bootstrap secondary color
>
  <FaClock className="me-2" />
  <span>{formattedDate} | {formattedTime}</span>
</div>


      {/* Right-to-left scrolling paragraph */}
      <div
        style={{
          backgroundColor: "#007bff",
          color: "white",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <p
          style={{
            display: "inline-block",
            paddingLeft: "100%",
            animation: "marquee 15s linear infinite",
            margin: 0,
          }}
        >
          Welcome to ClickNest — Your gateway to a smarter, faster, and more fun app experience!
        </p>
      </div>

      {/* Add keyframes globally in CSS or in a <style> tag */}
      <style>
        {`
          @keyframes marquee {
            0%   { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
        `}
      </style>
    </div>
  );
};

export default Header;
