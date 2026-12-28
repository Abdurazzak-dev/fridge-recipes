import './SliderControls.css';
import arrowIcon from '../../assets/hero-right-arrow.svg';

export default function SliderControls({ onPrevious, onNext }) {
  return (
    <div className="slider-controls">
      <button type="button" aria-label="Previous slide" onClick={onPrevious}>
        <img className="arrow-previous" src={arrowIcon} alt="" />
      </button>
      <button type="button" aria-label="Next slide" onClick={onNext}>
        <img src={arrowIcon} alt="" />
      </button>
    </div>
  );
}
