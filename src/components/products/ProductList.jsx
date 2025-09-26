import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const p = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(p);
  }, []);

  const handleAddProduct = () => {
    navigate("/products/add"); // go to AddProduct page
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Product List</h4>
        <button className="btn btn-primary" onClick={handleAddProduct}>
          Add Product
        </button>
      </div>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={i}>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => {
                    const updated = products.filter(x => x.name !== p.name);
                    setProducts(updated);
                    localStorage.setItem("products", JSON.stringify(updated));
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
