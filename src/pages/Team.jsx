// src/components/Team.js
import React from 'react';
import './Team.css'; // Import your CSS file for styling

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO', image: 'https://cdn.pixabay.com/photo/2016/09/24/03/20/man-1690965_1280.jpg' },
  { name: 'Bob Smith', role: 'CTO', image: 'https://cdn.pixabay.com/photo/2016/09/24/03/20/man-1690965_1280.jpg' },
  { name: 'Charlie Davis', role: 'Lead Developer', image: 'https://cdn.pixabay.com/photo/2016/09/24/03/20/man-1690965_1280.jpg' },
  // Add more team members as needed
];

const Team = () => {
  return (
    <div className="team">
      <h1>Our Team</h1>
      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <div key={index} className="team-member">
            <img src={member.image} alt={member.name} />
            <div className="team-info">
              <h2>{member.name}</h2>
              <p>{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;

