import { useEffect, useCallback } from "react";
import RecipeCard from "../components/recipes/RecipeCard";
import { useFavorites } from "../context/FavoritesContext";
import "./FavoritesPage.css";
import StatusMessage from "../components/ui/StatusMessage";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();

  const handleToggleFavorite = useCallback(
    (id) => toggleFavorite(favorites.find((r) => r.id === id)),
    [favorites, toggleFavorite],
  );

  useEffect(() => {
    document.title = "Favorites - Cookpal";
  }, []);

  if (favorites.length === 0) {
    return (
      <div className="page-container">
        <h1>Favorite recipes</h1>
        <StatusMessage message="No favorites yet" />
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>Favorite recipes</h1>
      <div className="recipe-grid">
        {favorites.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isFavorite={true}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}
