import './CommentButton.css';
import commentsIcon from '../../assets/comments.svg';

export default function CommentButton({ count }) {
  return (
    <span className="comment-count" aria-label={`${count} comments`} title={`${count} comments`}>
      <img src={commentsIcon} alt="" />
    </span>
  );
}
