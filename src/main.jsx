// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import FavoritesProvider from "./context/FavoritesProvider";
import CategoriesProvider from "./context/CategoriesProvider.jsx";
import ThemeProvider from "./context/ThemeProvider.jsx";
import AuthProvider from "./context/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <ThemeProvider>
        <FavoritesProvider>
          <CategoriesProvider>
            <App />
          </CategoriesProvider>
        </FavoritesProvider>
      </ThemeProvider>
    </AuthProvider>
  </BrowserRouter>,
);
