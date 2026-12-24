import './RecipeCard.css';
import CommentButton from './CommentButton';
import FavoriteButton from './FavoriteButton';
import RatingBadge from './RatingBadge';
import TimeBadge from './TimeBadge';

function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  const { id, title, image, category, rating, minutes, comments} = recipe;

  return (
    <article className="recipe-card">
      <div className="recipe-image-wrap">
        <img className="recipe-card-image" src={image} alt={title} loading="lazy" />
      </div>
      <div className="recipe-card-content">
        <div className="recipe-card-heading">
          <p className="recipe-category">{category}</p>
          <RatingBadge rating={rating} />
        </div>
        <h3>{title}</h3>
        <div className="recipe-card-meta">
          <TimeBadge minutes={minutes} />
          <div className="recipe-card-actions">
            <FavoriteButton
              isFavorite={isFavorite}
              onClick={() => onToggleFavorite(id)}
              recipeName={title}
            />
            <CommentButton count={comments} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default RecipeCard;