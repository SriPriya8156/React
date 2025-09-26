import React from 'react';
import ReactDOM from 'react-dom/client';
import { Home } from './Home';  // named export
import { AuthContextProvider } from './services/context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthContextProvider>
      <Home />   {/* Home is now inside the provider */}
    </AuthContextProvider>
  </React.StrictMode>
);
