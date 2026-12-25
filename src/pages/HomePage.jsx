import { useEffect } from "react";
import "./HomePage.css";
import ActionCardList from "../components/actions/ActionCardList";
import HeroSlider from "../components/hero/HeroSlider";
import RecipeGrid from "../components/recipes/RecipeGrid";
import RecommendedSection from "../components/recipes/RecommendedSection";
import StatusMessage from "../components/ui/StatusMessage";
import SkeletonCard from "../components/recipes/SkeletonCard";

export default function HomePage({
  popularRecipes,
  recommendedRecipes,
  favoriteIds,
  onToggleFavorite,
  onLoadMore,
  hasMore,
  loading,
  error,
}) {
  const recipeGridProps = { favoriteIds, onToggleFavorite };

  useEffect(() => {
    document.title = "Cookpal - Recipes";
  }, []);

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
        ) : popularRecipes.length === 0 ? (
          <StatusMessage message="Recipes not found" />
        ) : (
          <RecipeGrid recipes={popularRecipes} {...recipeGridProps} />
        )}
      </section>
      {!loading && (
        <RecommendedSection
          recipes={recommendedRecipes}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onLoadMore={onLoadMore}
          hasMore={hasMore}
        />
      )}
    </div>
  );
}
