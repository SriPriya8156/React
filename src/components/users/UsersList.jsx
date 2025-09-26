import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(u);
  }, []);

  const handleAddUser = () => {
    navigate("/users/add");
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Users List</h4>
        <button className="btn btn-primary" onClick={handleAddUser}>
          Add User
        </button>
      </div>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>First</th>
              <th>Last</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i}>
                <td>{u.firstName}</td>
                <td>{u.lastName}</td>
                <td>{u.email}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => {
                    const updated = users.filter(x => x.email !== u.email);
                    setUsers(updated);
                    localStorage.setItem("users", JSON.stringify(updated));
                  }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
