import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AmbianceProvider } from "./context/AmbianceContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AmbianceProvider>
        <App />
      </AmbianceProvider>
    </BrowserRouter>
  </React.StrictMode>
);
