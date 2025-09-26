import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="bg-light p-3" style={{ width: "220px", minHeight: "100vh" }}>
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <Link to="/products" className="nav-link fw-bold d-flex align-items-center">
            <i className="bi bi-box-seam me-2" style={{ fontSize: "1.2rem" }}></i>
            Products
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/users" className="nav-link fw-bold d-flex align-items-center">
            <i className="bi bi-people me-2" style={{ fontSize: "1.2rem" }}></i>
            Users
          </Link>
        </li>
      </ul>
    </div>
  );
}
