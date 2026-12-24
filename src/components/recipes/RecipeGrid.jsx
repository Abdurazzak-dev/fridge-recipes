import './RecipeGrid.css';
import RecipeCard from './RecipeCard';

export default function RecipeGrid({ recipes, favoriteIds, onToggleFavorite }) {
  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          isFavorite={favoriteIds.has(recipe.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
