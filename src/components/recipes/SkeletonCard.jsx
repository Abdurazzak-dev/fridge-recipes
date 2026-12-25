import "./SkeletonCard.css";

export default function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-block skeleton-image"></div>
      <div className="skeleton-block skeleton-line skeleton-line-short"></div>
      <div className="skeleton-block skeleton-line"></div>
    </div>
  );
}

