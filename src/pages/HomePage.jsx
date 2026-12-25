import { useEffect } from 'react';
import './HomePage.css';
import ActionCardList from '../components/actions/ActionCardList';
import HeroSlider from '../components/hero/HeroSlider';
import RecipeGrid from '../components/recipes/RecipeGrid';
import RecommendedSection from '../components/recipes/RecommendedSection';
import StatusMessage from '../components/ui/StatusMessage';

export default function HomePage({
  popularRecipes,
  recommendedRecipes,
  favoriteIds,
  onToggleFavorite,
  onLoadMore,
  hasMore,
}) {
  const recipeGridProps = { favoriteIds, onToggleFavorite };

  useEffect(() => {
    document.title = 'Cookpal - Recipes';
  }, []);

  return (
    <div className="page-container">
      <HeroSlider />
      <ActionCardList />
      <section className="popular-section" id="recipes" aria-label="Trending recipes">
        {popularRecipes.length > 0 ? (
          <RecipeGrid recipes={popularRecipes} {...recipeGridProps} />
        ) : (
          <StatusMessage message="No recipes match your search. Try another dish or category." />
        )}
      </section>
      <RecommendedSection
        recipes={recommendedRecipes}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        onLoadMore={onLoadMore}
        hasMore={hasMore}
      />
    </div>
  );
}
