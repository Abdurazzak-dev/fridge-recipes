import { useEffect, useCallback, useMemo, useState } from "react";
import "./HomePage.css";
import ActionCardList from "../components/actions/ActionCardList";
import HeroSlider from "../components/hero/HeroSlider";
import RecommendedSection from "../components/recipes/RecommendedSection";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import { toRecipe } from "../api/mealdb";
import RecipeResults from "../components/recipes/RecipeResults";

export default function HomePage() {
  const { favorites, toggleFavorite } = useFavorites();
  const favoriteIds = new Set(favorites.map((item) => item.id));

  const [visibleRecommended, setVisibleRecommended] = useState(8);

  useEffect(() => {
    document.title = "Cookpal - Recipes";
  }, []);
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=`;
  const { data, loading, error } = useFetch(url);

  const recipes = useMemo(() => {
    return (data?.meals ?? []).map((meal) => toRecipe(meal));
  }, [data]);

  const handleToggleFavorite = useCallback(
    (id) => toggleFavorite(recipes.find((r) => r.id === id)),
    [recipes, toggleFavorite],
  );

  const popular = recipes.slice(0, 8);
  const recommended = recipes.slice(8);
  const visibleRecipes = recommended.slice(0, visibleRecommended);

  return (
    <div className="page-container">
      <HeroSlider />
      <ActionCardList />
      <section
        className="popular-section"
        id="recipes"
        aria-label="Trending recipes"
      >
        <RecipeResults
          loading={loading}
          error={error}
          recipes={popular}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
        />
      </section>
      {!loading && (
        <RecommendedSection
          recipes={visibleRecipes}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onLoadMore={() => setVisibleRecommended((count) => count + 4)}
          hasMore={visibleRecommended < recommended.length}
        />
      )}
    </div>
  );
}
