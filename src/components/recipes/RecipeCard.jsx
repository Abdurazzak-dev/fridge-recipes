
import RatingBadge from "./RatingBadge";
function RecipeCard({ id, title, image, category, rating, isFavorite, onToggleFavorite }) {
  return (
    <article className="recipe-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{category}</p>
      <RatingBadge rating={rating} />
        <button onClick={() => onToggleFavorite(id)} aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
          {isFavorite ? '♥' : '♡'}
        </button>
    </article>
  );
}

export default RecipeCard;