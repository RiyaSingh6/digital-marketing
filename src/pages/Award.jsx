// src/components/Awards.js
import React from 'react';
import './Awards.css'; // Import your CSS file for styling

const awardsData = [
  {
    title: 'Award',
    year: 2023,
    description: 'Best Award',
    image: 'https://cdn.pixabay.com/photo/2024/04/05/05/16/trophy-8676528_1280.jpg',
  },
  {
    title: 'Award',
    year: 2023,
    description: 'Best Award',
    image: 'https://cdn.pixabay.com/photo/2024/04/05/05/16/trophy-8676528_1280.jpg',
  },
  {
    title: 'Award',
    year: 2023,
    description: 'Best Award',
    image: 'https://cdn.pixabay.com/photo/2024/04/05/05/16/trophy-8676528_1280.jpg',
  },
  // Add more awards as needed
];

const Awards = () => {
  return (
    <div className="awards">
      <h1>Our Awards</h1>
      <div className="awards-grid">
        {awardsData.map((award, index) => (
          <div key={index} className="award-card">
            <img src={award.image} alt={award.title} />
            <div className="award-info">
              <h2>{award.title}</h2>
              <p className="award-year">{award.year}</p>
              <p>{award.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Awards;
