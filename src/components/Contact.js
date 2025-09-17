 import React from "react";
import "../styles/Contact.css";
import mapImage from "../assets/map.png"; // ✅ use your map image here

function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-wrapper">
        {/* Left Section - Contact Info */}
        <div className="contact-info">
          <h2 className="contact-title">
            <span className="light">Contact </span>
            <span className="bold">Information</span>
          </h2>

          <p className="company-name">Company Name</p>
          <p className="address">1234 Sample Street Austin Texas 76401</p>

          <p className="phone">512.333.2222</p>
          <p className="email">sampleemail@gmail.com</p>

          <button className="contact-btn">CONTACT US</button>
        </div>

        {/* Right Section - Map Image */}
        <div className="contact-map">
          <img src={mapImage} alt="Map location" />
        </div>
      </div>
    </div>
  );
}

export default Contact;
