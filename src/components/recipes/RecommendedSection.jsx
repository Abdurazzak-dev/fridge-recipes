import './RecommendedSection.css';
import RecipeGrid from './RecipeGrid';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';
import StatusMessage from '../ui/StatusMessage';

export default function RecommendedSection({
  recipes,
  favoriteIds,
  onToggleFavorite,
  onLoadMore,
  hasMore,
}) {
  return (
    <section className="recommended-section" aria-labelledby="recommended-title">
      <SectionTitle id="recommended-title" title="Recommended Recipes" subtitle="recomendations" />
      {recipes.length > 0 ? (
        <RecipeGrid
          recipes={recipes}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <StatusMessage message="No recommended recipes found for this search." />
      )}
      {hasMore && <Button variant='primary' onClick={onLoadMore}>Load More</Button>}
    </section>
  );
}
