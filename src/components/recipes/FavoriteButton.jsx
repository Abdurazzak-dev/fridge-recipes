import './FavoriteButton.css';
import likeIcon from '../../assets/like.svg';

export default function FavoriteButton({ isFavorite, onClick, recipeName }) {
  return (
    <button
      className={`favorite-button${isFavorite ? ' is-favorite' : ''}`}
      type="button"
      aria-label={`${isFavorite ? 'Remove' : 'Add'} ${recipeName} ${isFavorite ? 'from' : 'to'} favorites`}
      aria-pressed={isFavorite}
      onClick={onClick}
    >
      <img src={likeIcon} alt="" />
    </button>
  );
}
