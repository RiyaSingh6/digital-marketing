import React from "react";
import styles from "./foot.module.css";

const Footer = () => {
  return (
    <footer className={styles.ftr}>
      <div className={styles.fct}>
        <div className={styles.abt}>
          <h2>About Us</h2>
          <p>We are a company dedicated to providing the best services...</p>
        </div>
        <div className={styles.lnk}>
          <h2>Quick Links</h2>
          <ul>
            <li><a href="#h">Home</a></li>
            <li><a href="#s">Services</a></li>
            <li><a href="#a">About</a></li>
            <li><a href="#c">Contact</a></li>
          </ul>
        </div>
        <div className={styles.cnt}>
          <h2>Contact Us</h2>
          <p>Email: info@example.com</p>
          <p>Phone: (123) 456-7890</p>
        </div>
      </div>
      <div className={styles.fbt}>
        &copy; 2024 YourCompany | Designed by RIYA SINGH
      </div>
    </footer>
  );
};

export default Footer;
