import React from 'react';
import { Link } from "react-router-dom"
import './about.css';
const About = () => {
  return (
    <>
     <h1 className='head'>About Us</h1>
      <section className='box'>
        <div className='im'>
          <img src="https://cdn.pixabay.com/photo/2020/12/09/03/10/digital-marketing-5816304_1280.jpg" alt="er" />
        </div>
        <div className='text'>
          <h5>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Qui nobis aspernatur possimus, animi, repellat autem temporibus non fuga laborum ullam sapiente eos quae eius enim nulla. Distinctio quas suscipit dolorem.</h5>
          <Link to="/services" className='but'>
            Learn more
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;
