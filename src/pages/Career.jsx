
import React from 'react';
import './Carerer.css'
const Careers = () => {
  return (
    <div className="careers">
  <div className="hero-section">
    <h1>Join Our Team</h1>
    <p>We're always looking for talented people to join our growing team.</p>
    <a href="jiopen-positions" className="btn-primary">View Open Positions</a>
  </div>

  <div className="about-section">
    <h2>Why Work With Us?</h2>
    <p>We offer a collaborative, inclusive environment where your growth is as important as ours. Our team is dedicated to innovation, creativity, and making an impact in our industry.</p>
  </div>

  <div className="benefits-section">
    <h2>Employee Benefits</h2>
    <ul className="benefits-list">
      <li><strong>Health Insurance:</strong> Comprehensive health coverage for you and your family.</li>
      <li><strong>Work-Life Balance:</strong> Flexible working hours and remote work opportunities.</li>
      <li><strong>Career Development:</strong> Continuous learning and professional growth opportunities.</li>
      <li><strong>Inclusive Culture:</strong> A diverse and supportive workplace for everyone.</li>
    </ul>
  </div>

  <div id="open-positions" className="positions-section">
    <h2>Open Positions</h2>
    <div className="job-listing">
      <h3>Frontend Developer</h3>
      <p>Location: Remote | Full-Time</p>
      <a href="ji" className="btn-secondary">Apply Now</a>
    </div>
    <div className="job-listing">
      <h3>Backend Developer</h3>
      <p>Location: Remote | Full-Time</p>
      <a href="ji" className="btn-secondary">Apply Now</a>
    </div>
    <div className="job-listing">
      <h3>Product Manager</h3>
      <p>Location: Remote | Full-Time</p>
      <a href="ji" className="btn-secondary">Apply Now</a>
    </div>
  </div>
</div>
    
  );
};

export default Careers;
