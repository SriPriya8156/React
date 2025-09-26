import React from "react";
import { Link } from "react-router-dom";
import { Button, Container } from "react-bootstrap";

function Welcome() {
  return (
    <Container className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h1 className="mb-4 text-primary">Welcome to ShopEase</h1>
      <p className="mb-4">Your one-stop online shop. Please register if you are new or login to continue.</p>
      <div>
        <Button as={Link} to="/signup" variant="success" className="me-3">Sign Up</Button>
        <Button as={Link} to="/login" variant="primary">Login</Button>
      </div>
    </Container>
  );
}

export default Welcome;
