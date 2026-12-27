import RecipeGrid from "./RecipeGrid";
import SkeletonCard from "./SkeletonCard";
import StatusMessage from "../ui/StatusMessage";

export default function RecipeResults({
  loading,
  error,
  recipes,
  favoriteIds,
  onToggleFavorite,
}) {
  return loading ? (
    <div role="status" aria-label="Loading recipes">
      <div className="recipe-grid">
        {Array.from({ length: 8 }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    </div>
  ) : error ? (
    <StatusMessage message={error} />
  ) : recipes.length === 0 ? (
    <StatusMessage message="Recipes not found" />
  ) : (
    <RecipeGrid
      recipes={recipes}
      favoriteIds={favoriteIds}
      onToggleFavorite={onToggleFavorite}
    />
  );
}
