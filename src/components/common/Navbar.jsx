import React from "react";
import { Link } from "react-router-dom";
//import "./Navbar.css";
export default function AppNavbar({ user, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        {/* Brand with unique color */}
        <Link to="/" className="navbar-brand fw-bold text-primary">
          ShopEase
        </Link>

        <div className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            {!user && (
              <>
                <li className="nav-item">
                  <Link to="/login" className="nav-link">Login</Link>
                </li>
                <li className="nav-item">
                  <Link to="/signup" className="nav-link">Signup</Link>
                </li>
              </>
            )}
            {user && (
              <li className="nav-item">
                <span className="nav-link" style={{ cursor: "pointer" }} onClick={onLogout}>
                  Logout
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
