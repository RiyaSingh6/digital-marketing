import React, { useState, useRef, useEffect } from 'react';
import './slider.css';
import si1 from '../assets/image1.png';
import si2 from '../assets/image2.png';
import si3 from '../assets/image3.png';

const Slider = () => {
  const slides = [
    { image: si1, text: "Slide 1 text goes here" },
    { image: si2, text: "Slide 2 text goes here" },
    { image: si3, text: "Slide 3 text goes here" }
  ];

  const totalSlides = slides.length;
  const [slideIndex, setSlideIndex] = useState(1); // start on first real slide
  const [transition, setTransition] = useState(true);
  const sliderRef = useRef(null);

  // Move to next slide
  const nextSlide = () => {
    setSlideIndex((prev) => prev + 1);
    setTransition(true);
  };

  // Move to prev slide
  const prevSlide = () => {
    setSlideIndex((prev) => prev - 1);
    setTransition(true);
  };

  // Handle infinite loop (reset to real slide after clone)
  const handleTransitionEnd = () => {
    if (slideIndex === 0) {
      setTransition(false);
      setSlideIndex(totalSlides);
    } else if (slideIndex === totalSlides + 1) {
      setTransition(false);
      setSlideIndex(1);
    }
  };

  useEffect(() => {
    if (!transition) {
      // restore transition after resetting
      const timer = setTimeout(() => setTransition(true), 20);
      return () => clearTimeout(timer);
    }
  }, [transition]);

  return (
    <div className="slider" ref={sliderRef}>
      <div
        className="slides"
        style={{
          transform: `translateX(-${slideIndex * 100}%)`,
          transition: transition ? 'transform 0.4s ease-in-out' : 'none',
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {/* Clone last slide */}
        <div className="slide">
          <img src={slides[slides.length - 1].image} alt="last-clone" />
          <div className="slide-text">{slides[slides.length - 1].text}</div>
        </div>

        {/* Real slides */}
        {slides.map((slide, i) => (
          <div className="slide" key={i}>
            <img src={slide.image} alt={`slide-${i}`} />
            <div className="slide-text">{slide.text}</div>
          </div>
        ))}

        {/* Clone first slide */}
        <div className="slide">
          <img src={slides[0].image} alt="first-clone" />
          <div className="slide-text">{slides[0].text}</div>
        </div>
      </div>

      {/* Buttons */}
      <button className="prev" onClick={prevSlide}>&#10094;</button>
      <button className="next" onClick={nextSlide}>&#10095;</button>

      {/* Dots */}
      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`dot ${slideIndex === i + 1 ? 'active' : ''}`}
            onClick={() => setSlideIndex(i + 1)}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
