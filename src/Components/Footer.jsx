import React from "react";
import "./Footer.component.css";

const Footer = () => {
  return (
    <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top bg-dark text-light">
      <div className="col-md-4 d-flex align-items-center">
        <a
          href="/"
          className="mb-3 me-2 mb-md-0 text-decoration-none text-light"
          aria-label="Company"
        >
          <svg className="bi" width="30" height="24" aria-hidden="true">
            <use xlinkHref="#bootstrap" />
          </svg>
        </a>
        <span className="mb-3 mb-md-0">© 2025 Company, Inc</span>
      </div>

      <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
        <li className="ms-3">
          <a className="text-light fs-5" href="#" aria-label="Instagram">
            <i className="bi bi-instagram"></i>
          </a>
        </li>
        <li className="ms-3">
          <a className="text-light fs-5" href="#" aria-label="Facebook">
            <i className="bi bi-facebook"></i>
          </a>
        </li>
      </ul>
    </footer>
  );
};

export default Footer;
