
import React, { useState } from "react";
import "./navbar.css"; // Import the CSS file
import { Link } from "react-router-dom";
import image1 from '../assets/home.png';
import image2 from '../assets/imagecontact.png';
import image3 from '../assets/imageaward.png';
import image4 from '../assets/clients.png';
import image5 from '../assets/career.png';
import image6 from '../assets/ourwork.png';
import image7 from '../assets/about.png';
import image8 from '../assets/team.png';
import logo from '../assets/Click Craft.png';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleItemClick = (index) => {
    setActiveIndex(index);
    closeMenu();
  };

  const menuItems = [
    { to: "/home", image: image1, text: "HOME" },
    { to: "/about", image: image7, text: "ABOUT US" },
    { to: "/services", image: image6, text: "SERVICES" },
    { to: "/clients", image: image4, text: "CLIENTS" },
    { to: "/team", image: image8, text: "TEAM" },
    { to: "/career", image: image5, text: "CAREER" },
    { to: "/awards", image: image3, text: "AWARDS" },
    { to: "/contact", image: image2, text: "CONTACT" }
  ];

  return (
    <div className="navbar-section">
      <nav className="navbar">
      <div className="logo-container">
      <Link to="/" className="logo" onClick={() => { closeMenu(); setActiveIndex(null); }}>
      <img src={logo} alt="Logo" className="logo-image" />
      </Link>
      <div className="menu-toggle" onClick={toggleMenu}>
        <img
          src="https://www.svgrepo.com/download/389745/button-circle-round-menu.svg"
          alt="Menu" className="menu"
        />
      </div>
    </div>
        <ul className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          {menuItems.map((item, index) => (
            <li
              key={index}
              className={activeIndex === index ? "active" : ""}
              onClick={() => handleItemClick(index)}
            >
              <img src={item.image} alt={item.text} className="nav-image" />
              <Link to={item.to} onClick={closeMenu}>{item.text}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
