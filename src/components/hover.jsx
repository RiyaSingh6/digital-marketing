import React, { useState } from 'react';
import "./hover.css";
import defaultImage from '../assets/main.png';
import hoverImage from '../assets/hover1.png';
import hoverImage2 from '../assets/hover2.png';
import hoverImage3 from '../assets/hover3.png';

const HoverImageComponent = () => {
  const [hoveredElement, setHoveredElement] = useState(null);

  const handleMouseEnter = (element) => {
    setHoveredElement(element);
  };

  const handleMouseLeave = () => {
    setHoveredElement(null);
  };

  const getHoverImage = () => {
    switch (hoveredElement) {
      case 'marketing mafia':
        return hoverImage;
      case 'better':
        return hoverImage2;
      case 'bigger':
        return hoverImage3;
      default:
        return defaultImage;
    }
  };

  return (
    <div className="container">
      <img src={getHoverImage()} alt="Sample" className="image" />
      <div className="text-overlay">
        <div className={`main-line ${hoveredElement && hoveredElement !== 'marketing mafia' ? 'hidden' : ''}`}>
         <span>We are</span> <a 
            href="#lol"
            className="superbold"
            onMouseEnter={() => handleMouseEnter('marketing mafia')}
            onMouseLeave={handleMouseLeave}
          >
            Marketing Mafia
          </a>
        </div>
        <div className={`additional-line ${hoveredElement && hoveredElement !== 'better' ? 'hidden' : ''}`}>
          Skilled enough to know <a 
            href="#mol"
            className="superbold"
            onMouseEnter={() => handleMouseEnter('better')}
            onMouseLeave={handleMouseLeave}
          >
            Better
          </a>
        </div>
        <div className={`additional-line ${hoveredElement && hoveredElement !== 'bigger' ? 'hidden' : ''}`}>
          Wild enough to think <a 
            href="#col"
            className="superbold"
            onMouseEnter={() => handleMouseEnter('bigger')}
            onMouseLeave={handleMouseLeave}
          >
            Bigger!
          </a>
        </div>
      </div>
    </div>
  );
};

export default HoverImageComponent;
