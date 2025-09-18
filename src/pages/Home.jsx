import React from 'react';
import "./Home.css";


const Home = () => {
  return (
    <>
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to MySite</h1>
        <p>Your one-stop solution for all things awesome.</p>
        <a href="#contact" className="cta-button">Get in Touch</a>
      </section>
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id nulla nec nisi facilisis dictum.</p>
      </section>
      <section id="services" className="services">
        <h2>Our Services</h2>
        <div className="service-card">
          <h3>Service One</h3>
          <p>Description of service one.</p>
        </div>
        <div className="service-card">
          <h3>Service Two</h3>
          <p>Description of service two.</p>
        </div>
        <div className="service-card">
          <h3>Service Three</h3>
          <p>Description of service three.</p>
        </div>
      </section>
    </div>
    </>
  );
};

export default Home;
