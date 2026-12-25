import RecipeCard from "../components/recipes/RecipeCard";
import { useFavorites } from "../context/FavoritesContext";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();

  if (favorites.length === 0) {
    return <p>No favorites yet</p>;
  }

  return (
    <section>
      <h1>Favorites</h1>
      <div className="recipe-list">
        {favorites.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isFavorite={true}
            onToggleFavorite={() => toggleFavorite(recipe)}
          />
        ))}
      </div>
    </section>
  );
}