import { useEffect, useCallback, useMemo, useState } from "react";
import "./HomePage.css";
import ActionCardList from "../components/actions/ActionCardList";
import HeroSlider from "../components/hero/HeroSlider";
import RecipeGrid from "../components/recipes/RecipeGrid";
import RecommendedSection from "../components/recipes/RecommendedSection";
import StatusMessage from "../components/ui/StatusMessage";
import SkeletonCard from "../components/recipes/SkeletonCard";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import { toRecipe } from "../api/mealdb";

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
        ) : popular.length === 0 ? (
          <StatusMessage message="Recipes not found" />
        ) : (
          <RecipeGrid
            recipes={popular}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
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
