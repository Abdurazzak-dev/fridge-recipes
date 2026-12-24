import './ActionCard.css';
import chevronIcon from '../../assets/right-chevron.svg';

export default function ActionCard({ label, tone }) {
  return (
    <a className={`action-card action-card--${tone}`} href="#recipes">
      <span>{label}</span>
      <img src={chevronIcon} alt="" />
    </a>
  );
}
