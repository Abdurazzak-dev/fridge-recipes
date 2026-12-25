import { useState } from "react";
import { FavoritesContext } from "./FavoritesContext";

export default function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function toggleFavorite(recipe) {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === recipe.id);

      return exists
        ? current.filter((item) => item.id !== recipe.id)
        : [...current, recipe];
    });
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
