import React from "react";
import './Services.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe,faMobileScreenButton,faMagnifyingGlassDollar} from "@fortawesome/free-solid-svg-icons";
import {faSquareInstagram,faFigma,faReact}from"@fortawesome/free-brands-svg-icons";
const Services = () => {
  return (
    <>
    <div className="all">
    <h1 className="section-heading">Our Services</h1>
    <section>
      <div className="row">
      </div>
      <div className="row">
        <div className="column">
          <div className="card">
            <div className="icon-wrapper">
            <FontAwesomeIcon icon={faGlobe} bounce />
            </div>
            <h3>Digital Marketing</h3>
            <p className="pop">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam
              consequatur necessitatibus eaque.
            </p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <div className="icon-wrapper">
            <FontAwesomeIcon icon={faSquareInstagram} bounce />
            </div>
            <h3>Influencer Marketing</h3>
            <p className="pop">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam
              consequatur necessitatibus eaque.
            </p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <div className="icon-wrapper">
            <FontAwesomeIcon icon={faFigma} bounce />
            </div>
            <h3>UI/UX Designing</h3>
            <p className="pop">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam
              consequatur necessitatibus eaque.
            </p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <div className="icon-wrapper">
            <FontAwesomeIcon icon={faReact} bounce />
            </div>
            <h3>Website Development</h3>
            <p className="pop">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam
              consequatur necessitatibus eaque.
            </p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <div className="icon-wrapper">
            <FontAwesomeIcon icon={faMobileScreenButton} bounce />
            </div>
            <h3>App Development</h3>
            <p className="pop">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam
              consequatur necessitatibus eaque.
            </p>
          </div>
        </div>
        <div className="column">
          <div className="card">
            <div className="icon-wrapper">
            <FontAwesomeIcon icon={faMagnifyingGlassDollar} bounce/>
            </div>
            <h3>SEO</h3>
            <p className="pop">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam
              consequatur necessitatibus eaque.
            </p>
          </div>
        </div>
      </div>
    </section>
    </div>
    </>
  );
};

export default Services;
