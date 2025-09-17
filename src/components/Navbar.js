 import React from "react";
import { Link } from "react-router-dom";   // ✅ Import Link
import "../styles/Navbar.css";

import logo from "../assets/logo.png"; // make sure your logo image is in src/assets/

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo & Project Name */}
      <div className="navbar-left">
        <img src={logo} alt="Logo" className="logo" />
        <span className="project-name"></span>
      </div>

      {/* Menu Items */}
      <ul className="navbar-menu">
        <li><Link to="/" className="active">MAIN</Link></li>
        <li><Link to="/gallery">GALLERY</Link></li>
        <li><Link to="/projects">PROJECTS</Link></li>
        <li><Link to="/certifications">CERTIFICATIONS</Link></li>
        <li><Link to="/contact">CONTACTS</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
