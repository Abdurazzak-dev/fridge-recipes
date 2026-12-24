import './HeroSlider.css';
import { useState } from 'react';
import heroImage from '../../assets/food/hero-salad.jpg';
import pastaImage from '../../assets/food/pasta.jpg';
import HeroSlide from './HeroSlide';
import SliderControls from './SliderControls';

const slides = [
  {
    eyebrow: 'Trending now',
    title: 'Mike’s famous salad with cheese',
    author: 'John Mike',
    image: heroImage,
  },
  {
    eyebrow: 'Made for sharing',
    title: 'A little taste of Italy',
    author: 'Cookpal kitchen',
    image: pastaImage,
  },
];

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const showSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section className="hero-slider" aria-label="Featured recipes">
      <HeroSlide slide={slides[activeSlide]} />
      <SliderControls
        onPrevious={() => showSlide(-1)}
        onNext={() => showSlide(1)}
      />
    </section>
  );
}
