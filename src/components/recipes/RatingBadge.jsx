import './RatingBadge.css';
import ratingIcon from '../../assets/rating-star.svg';

function RatingBadge({ rating }) {
    return (
        <div className="rating-badge">
            <img src={ratingIcon} alt="Rating" />
            <span> {rating.toFixed(1)}</span>
        </div>
    );
}

export default RatingBadge