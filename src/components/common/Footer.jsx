import React from "react";

export default function Footer() {
  return (
    <footer className="bg-light text-center py-3 mt-auto">
      <div className="container">
        <small>© {new Date().getFullYear()} ShopEase — All rights reserved</small>
      </div>
    </footer>
  );
}
