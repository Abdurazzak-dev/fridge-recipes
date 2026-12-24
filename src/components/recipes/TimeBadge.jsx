import './TimeBadge.css';
export default function TimeBadge({ minutes }) {
  return (
    <span className="time-badge">
      {minutes} min
    </span>
  );
}
