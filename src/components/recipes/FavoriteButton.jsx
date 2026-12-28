import './FavoriteButton.css';
import likeIcon from '../../assets/like.svg';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function FavoriteButton({ isFavorite, onClick, recipeName }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleClick() {
    // Лайкать можно только после входа
    if (!user) {
      navigate('/login', { state: { from: location.pathname + location.search } });
      return;
    }
    onClick();
  }

  return (
    <button
      className={`favorite-button${isFavorite ? ' is-favorite' : ''}`}
      type="button"
      aria-label={`${isFavorite ? 'Remove' : 'Add'} ${recipeName} ${isFavorite ? 'from' : 'to'} favorites`}
      aria-pressed={isFavorite}
      onClick={handleClick}
    >
      <img src={likeIcon} alt="" />
    </button>
  );
}
