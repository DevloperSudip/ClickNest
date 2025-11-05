import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BsList, BsX } from "react-icons/bs"; // using react-icons

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div
      className={`sidebar d-flex flex-column bg-dark text-white`}
      style={{
        width: isOpen ? "250px" : "60px",
        transition: "width 0.3s",
        minHeight: "100vh",
      }}
    >
      {/* Toggle button */}
      <button
        onClick={toggleSidebar}
        className="btn btn-light btn-sm m-2 d-flex align-items-center justify-content-center"
      >
        {isOpen ? <BsX size={20} /> : <BsList size={20} />}
      </button>

      {/* Links */}
      <nav className="d-flex flex-column mt-3">
        <Link to="/" className="text-white p-2">
          {isOpen ? "Home" : "🏠"}
        </Link>
        <Link to="/login" className="text-white p-2">
          {isOpen ? "Login" : "🔑"}
        </Link>
        <Link to="/register" className="text-white p-2">
          {isOpen ? "Register" : "📝"}
        </Link>
        <Link to="#" className="text-white p-2">
          {isOpen ? "Dashboard" : "📊"}
        </Link>
        <Link to="#" className="text-white p-2">
          {isOpen ? "Products" : "📦"}
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
