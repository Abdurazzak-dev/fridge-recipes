import { useEffect } from "react";
import RecipeCard from "../components/recipes/RecipeCard";
import { useFavorites } from "../context/FavoritesContext";
import "./FavoritesPage.css";
export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    document.title = "Favorites - Cookpal";
  }, []);

  if (favorites.length === 0) {
    return <p>No favorites yet</p>;
  }

  return (
    <div  className="page-container">
      <h1>Favorites recipes</h1>
      <div className="recipe-grid">
        {favorites.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isFavorite={true}
            onToggleFavorite={() => toggleFavorite(recipe)}
          />
        ))}
      </div>
  </div>
  );
}