import React, { useState } from 'react';
import './buttonc.css';
import kitkatImage from '../assets/1.png';
import mahipalImage from '../assets/2.png';
import mamaEarthImage from '../assets/3.png';
import zomatoImage from '../assets/4.png';

const ImageSwitcher = () => {
  const [activeButton, setActiveButton] = useState('kitkat');

  const getRightSideImage = () => {
    switch (activeButton) {
      case 'kitkat':
        return kitkatImage;
      case 'mahipal':
        return mahipalImage;
      case 'mama earth':
        return mamaEarthImage;
      case 'zomato':
        return zomatoImage;
      default:
        return '';
    }
  };

  const getLeftSectionClass = () => {
    switch (activeButton) {
      case 'kitkat':
        return 'kitkat';
      case 'mahipal':
        return 'mahipal';
      case 'mama earth':
        return 'mama-earth';
      case 'zomato':
        return 'zomato';
      default:
        return '';
    }
  };

  const handleButtonClick = (button) => {
    setActiveButton(button);
  };

  return (
    <div className="button-container">
      <div className={`left-section ${getLeftSectionClass()}`}>
        <button 
          className={activeButton === 'kitkat' ? 'active' : ''} 
          onClick={() => handleButtonClick('kitkat')}
        >
          ABCD
        </button>
        <button 
          className={activeButton === 'mahipal' ? 'active' : ''} 
          onClick={() => handleButtonClick('mahipal')}
        >
          ABCD
        </button>
        <button 
          className={activeButton === 'mama earth' ? 'active' : ''} 
          onClick={() => handleButtonClick('mama earth')}
        >
         ABCD
        </button>
        <button 
          className={activeButton === 'zomato' ? 'active' : ''} 
          onClick={() => handleButtonClick('zomato')}
        >
          ABCD
        </button>
      </div>
      <div className="right-section">
        {activeButton && <img src={getRightSideImage()} alt="Display" />}
      </div>
    </div>
  );
};

export default ImageSwitcher;
