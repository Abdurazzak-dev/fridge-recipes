import { useCallback, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import useFetch from "../hooks/useFetch";
import SkeletonCard from "../components/recipes/SkeletonCard";
import RecipeGrid from "../components/recipes/RecipeGrid";
import StatusMessage from "../components/ui/StatusMessage";
import { toRecipe } from "../api/mealdb";

function filterRecipes(recipes, query) {
  const normalizedQuery = query.trim().toLowerCase();

  return recipes.filter((recipe) => {
    const matchesQuery =
      !normalizedQuery ||
      `${recipe.title} ${recipe.category}`
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesQuery;
  });
}

export default function RecipesPage() {
  useEffect(() => {
    document.title = "Recipes - Cookpal";
  }, []);

  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "All categories";

  const isAllCategories = category === "All categories";
  let url;

  if (isAllCategories) {
    url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`;
  } else {
    url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`;
  }

  const { data, loading, error } = useFetch(url);

  const filtered = useMemo(() => {
    const recipes = (data?.meals ?? []).map((meal) => toRecipe(meal, category));
    return filterRecipes(recipes, query);
  }, [data, query, category]);

  const { favorites, toggleFavorite } = useFavorites();
  const favoriteIds = new Set(favorites.map((item) => item.id));

  const handleToggleFavorite = useCallback(
    (id) => toggleFavorite(filtered.find((r) => r.id === id)),
    [filtered, toggleFavorite],
  );

  return (
    <div className="page-container">
      <h1>Recipes</h1>
      {loading ? (
        <div role="status" aria-label="Loading recipes">
          <div className="recipe-grid">
            {Array.from({ length: 8 }, (_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        </div>
      ) : error ? (
        <StatusMessage message={error} />
      ) : filtered.length === 0 ? (
        <StatusMessage message="Recipes not found" />
      ) : (
        <RecipeGrid
          recipes={filtered}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
}
