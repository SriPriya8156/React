import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import AppNavbar from "./components/common/Navbar";
import Sidebar from "./components/common/Sidebar";
import Footer from "./components/common/Footer";

import HomePage from "./pages/HomePage";
import LoginPage from "./components/auth/LoginPage";
import SignupPage from "./components/auth/SignupPage";
import ProductList from "./components/products/ProductList";
import AddProduct from "./components/products/AddProduct";
import UsersList from "./components/users/UsersList";
import AddUser from "./components/users/AddUser";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) setUser(currentUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <AppNavbar user={user} onLogout={handleLogout} />
        <div className="d-flex flex-grow-1">
          {user && <Sidebar />}
          <div className="p-4 flex-grow-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              {!user && <Route path="/login" element={<LoginPage setUser={setUser} />} />}
              {!user && <Route path="/signup" element={<SignupPage />} />}
              {user && <Route path="/products" element={<ProductList />} />}
              {user && <Route path="/products/add" element={<AddProduct />} />}
              {user && <Route path="/users" element={<UsersList />} />}
              {user && <Route path="/users/add" element={<AddUser />} />}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
