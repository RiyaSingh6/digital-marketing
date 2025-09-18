import React from "react";
import "./sty.css";
import kit from "../assets/kitkat.png";
import mah from "../assets/mahipal.png";
import zom from "../assets/zomato.png";

const Clients = () => {
  const logos = [kit, mah, zom, kit, mah, zom, kit, mah, zom];

  return (
    <>
      <h1 className="heading">Our Clients</h1>

      <div className="carousel">
        <div className="carousel-track">
          {logos.map((logo, index) => (
            <div className="carousel-slide" key={index}>
              <img src={logo} alt={`Client ${index + 1}`} />
            </div>
          ))}
          {/* duplicate logos for infinite loop */}
          {logos.map((logo, index) => (
            <div className="carousel-slide" key={`dup-${index}`}>
              <img src={logo} alt={`Client Duplicate ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Clients;
