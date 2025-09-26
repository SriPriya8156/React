import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthContextProvider } from "./services/context/AuthContext";  
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css'; // Make sure bootstrap CSS is included

// Import Home
import { Home } from './Home';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthContextProvider>
        {/* Render your Home component here */}
        <Home />

        {/* Example Bootstrap button (optional) */}
        <div className="m-3">
          <button className="btn btn-primary">Bootstrap Button</button>
        </div>
      </AuthContextProvider>
    </BrowserRouter>
  </StrictMode>
);
