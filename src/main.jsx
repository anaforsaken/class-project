// Entry point: this is the first JS file that runs in the browser
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // enables page routing without reload
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx"; // shares login state with every component
import "./index.css"; // Tailwind styles

// Mount the React app inside <div id="root"> from index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Router must wrap everything that uses routes or navigation */}
    <BrowserRouter>
      {/* AuthProvider must be inside the router and outside App so all pages can read the user */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
