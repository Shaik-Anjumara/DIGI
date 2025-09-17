 import React from "react";
import "../styles/Footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";
   // first logo
import logo2 from "../assets/logo2.png";   // second logo

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo Section */}
        <div className="footer-logo">
          
          <img src={logo2} alt="Second Logo" className="footer-second-logo" />
        </div>

        {/* Information Section */}
        <div className="footer-info">
          <h4>Information</h4>
           
            <li>Main</li>
            <li>Gallery</li>
            <li>Projects</li>
            <li>Certifications</li>
            <li>Contacts</li>
           
        </div>

        {/* Contacts Section */}
        <div className="footer-contacts">
          <h4>Contacts</h4>
          <p>📍 1234 Sample Street<br />Austin Texas 78704</p>
          <p>📞 512.333.2222</p>
          <p>✉️ sampleemail@gmail.com</p>
        </div>

        {/* Social Media Section */}
        <div className="footer-social">
          <h4>Social Media</h4>
          <div className="social-icons">
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedinIn />
            <FaPinterestP />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
