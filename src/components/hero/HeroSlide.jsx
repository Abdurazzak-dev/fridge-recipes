import './HeroSlide.css';
import { Link } from 'react-router-dom';

export default function HeroSlide({ slide }) {
  return (
    <div
      className="hero-slide"
      style={{ backgroundImage: `linear-gradient(90deg, rgba(20, 20, 18, .78), rgba(20, 20, 18, .1)), url("${slide.image}")` }}
    >
      <div className="hero-copy">
        <p className="hero-eyebrow">{slide.eyebrow}</p>
        <h1>{slide.title}</h1>
        <p className="hero-text">{slide.text}</p>
        <Link className="hero-link" to={slide.link.to}>
          {slide.link.label}
        </Link>
      </div>
    </div>
  );
}
