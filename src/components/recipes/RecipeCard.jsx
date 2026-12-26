import "./RecipeCard.css";
import CommentButton from "./CommentButton";
import FavoriteButton from "./FavoriteButton";
import RatingBadge from "./RatingBadge";
import { Link } from "react-router-dom";
import { memo } from "react";

function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  const { id, title, image, category, rating, comments } = recipe;

  return (
    <article className="recipe-card">
      <Link
        to={`/recipes/${id}`}
        className="recipe-card-link"
        aria-label={`View recipe for ${title}`}
      >
        <div className="recipe-image-wrap">
          <img
            className="recipe-card-image"
            src={image}
            alt={title}
            loading="lazy"
          />
        </div>
      </Link>
      <div className="recipe-card-content">
        <div className="recipe-card-heading">
          <p className="recipe-category">{category}</p>
          <RatingBadge rating={rating} />
        </div>
        <div className="recipe-card-meta">
          <Link
            to={`/recipes/${id}`}
            className="recipe-card-link recipe-card-title"
            aria-label={`View recipe for ${title}`}
          >
            <h3>{title}</h3>
          </Link>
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

export default memo(RecipeCard);
