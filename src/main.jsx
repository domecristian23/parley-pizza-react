import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { ProductosProvider } from "./context/ProductosContext";
import "./styles/index.css";

// HashRouter evita errores 404 al recargar páginas internas en GitHub Pages
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <ProductosProvider>
        <App />
      </ProductosProvider>
    </HashRouter>
  </React.StrictMode>
);
