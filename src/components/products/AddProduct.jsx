import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.preventDefault();
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const newProduct = { name, price };
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));
    alert("Product added!");
    navigate("/products"); // back to Product List
  };

  return (
    <div className="container mt-3" style={{ maxWidth: "500px" }}>
      <h4 className="mb-3">Add Product</h4>
      <form onSubmit={handleAdd}>
        <input type="text" placeholder="Product Name" className="form-control mb-2" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="number" placeholder="Price" className="form-control mb-2" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <button type="submit" className="btn btn-success w-100">Add Product</button>
      </form>
    </div>
  );
}
