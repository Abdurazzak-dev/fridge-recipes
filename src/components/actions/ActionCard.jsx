import './ActionCard.css';
import { Link } from 'react-router-dom';
import chevronIcon from '../../assets/right-chevron.svg';

export default function ActionCard({ label, to, tone }) {
  return (
    <Link className={`action-card action-card--${tone}`} to={to}>
      <span>{label}</span>
      <img src={chevronIcon} alt="" />
    </Link>
  );
}
