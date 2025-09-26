import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div
      style={{
        backgroundImage: "url(/images/home-bg.jpg)", // path relative to public folder
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          padding: "50px",
          borderRadius: "12px",
          textAlign: "center",
          color: "white",
          maxWidth: "700px",
        }}
      >
        <h1 className="display-4 fw-bold">Welcome to ShopEase</h1>
        <p className="lead mt-3">
          A simple and professional platform to manage <b>Products</b> and <b>Users</b> efficiently.
        </p>

        <div className="mt-4">
          <Link to="/login" className="btn btn-light me-3 btn-lg">
            Login
          </Link>
          <Link to="/signup" className="btn btn-primary btn-lg">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
