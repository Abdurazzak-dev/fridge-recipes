import './HeroSlider.css';
import { useState } from 'react';
import heroImage from '../../assets/food/hero-salad.jpg';
import pastaImage from '../../assets/food/pasta.jpg';
import HeroSlide from './HeroSlide';
import SliderControls from './SliderControls';

const slides = [
  {
    eyebrow: 'Cookpal recipes',
    title: 'Find something tasty to cook today',
    text: 'Search hundreds of recipes by name or category.',
    link: { label: 'Explore recipes', to: '/recipes' },
    image: heroImage,
  },
  {
    eyebrow: 'Taste of Italy',
    title: 'Pasta classics for every day',
    text: 'Simple Italian dishes you can make at home.',
    link: { label: 'See pasta recipes', to: '/recipes?category=Pasta' },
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
