 import React from "react";
import "../styles/Main.css";
import building from "../assets/building.png";
import landing from "../assets/landing.png";
import logo from "../assets/logo.png";  

// About section images
import about1 from "../assets/about1.png"; 
import about2 from "../assets/about2.png";
import about3 from "../assets/about3.png";

// Our Projects section images
import projectsImg from "../assets/projects.png";     // first project image
import contactFormImg from "../assets/contactform.png"; // second image (Contact Form)

const Main = () => {
  return (
    <>
      {/* Landing Page */}
      <section className="landing-page">
        <img src={landing} alt="Landing" className="landing-image" />
        <img src={logo} alt="Logo" className="landing-logo" />
      </section>

      {/* Main Section */}
      <section className="main">
        <div className="main-left">
          <h2 className="main-subtitle">PROJECT</h2>
          <h1 className="main-title">Lorum</h1>

          <div className="main-controls">
            <button className="arrow">←</button>
            <button className="arrow">→</button>
          </div>

          <div className="main-counter">
            <span className="current">01</span>
            <span className="divider">/</span>
            <span className="total">02</span>
          </div>
        </div>

        <div className="main-right">
          <div className="main-image-container">
            <img src={building} alt="Project" className="main-image" />
            <button className="view-project">VIEW PROJECT →</button>
          </div>
        </div>
      </section>

      {/* ✅ About Section */}
      <section className="about-section" id="about">
        {/* Left side images */}
        <div className="about-images">
          <div className="top-row">
            <img src={about1} alt="About 1" />
            <img src={about2} alt="About 2" />
          </div>
          <div className="bottom-row">
            <img src={about3} alt="About 3" />
          </div>
        </div>

        {/* Right side text */}
        <div className="about-text">
          <h2 className="about-title">About</h2>
          <p className="about-description">
            Lorem Ipsum is simply dummy text of the printing and typesetting 
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged.
          </p>
          <button className="read-more">
            READ MORE <span className="arrow">→</span>
          </button>
        </div>
      </section>

      {/* ✅ Mission Statement Section */}
      <section className="mission-section">
        <h2 className="mission-title">Main Focus / Mission Statement</h2>
        <div className="mission-row">
          <div className="mission-item">
            <span className="mission-number">1</span>
            <p className="mission-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed efficitur, lectus et facilisis placerat.
            </p>
          </div>
          <div className="mission-item">
            <span className="mission-number">2</span>
            <p className="mission-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed efficitur, lectus et facilisis placerat, magna mauris 
              porttitor tortor, a auctor est felis ut nisl.
            </p>
          </div>
        </div>
      </section>

      {/* ✅ Our Projects Section */}
      <section className="projects-section">
         
        <div className="projects-image-container">
          <img src={projectsImg} alt="Our Project 1" className="projects-image" />
        </div>
        <div className="projects-image-container">
          <img src={contactFormImg} alt="Contact Form" className="projects-image" />
        </div>
      </section>
    </>
  );
};

export default Main;
