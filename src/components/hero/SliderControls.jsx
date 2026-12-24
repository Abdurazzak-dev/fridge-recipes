import './SliderControls.css';
import arrowIcon from '../../assets/hero-right-arrow.svg';

export default function SliderControls({ onPrevious, onNext }) {
  return (
    <div className="slider-controls" aria-label="Featured recipes">
      <button type="button" aria-label="Previous featured recipe" onClick={onPrevious}>
        <img className="arrow-previous" src={arrowIcon} alt="" />
      </button>
      <button type="button" aria-label="Next featured recipe" onClick={onNext}>
        <img src={arrowIcon} alt="" />
      </button>
    </div>
  );
}
