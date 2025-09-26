import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const newUser = { firstName, lastName, email };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("User added!");
    navigate("/users");
  };

  return (
    <div className="container mt-3" style={{ maxWidth: "500px" }}>
      <h4 className="mb-3">Add User</h4>
      <form onSubmit={handleAdd}>
        <input type="text" placeholder="First Name" className="form-control mb-2" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
        <input type="text" placeholder="Last Name" className="form-control mb-2" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
        <input type="email" placeholder="Email" className="form-control mb-2" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type="submit" className="btn btn-success w-100">Add User</button>
      </form>
    </div>
  );
}
