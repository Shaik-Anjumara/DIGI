import React from "react";
import "../styles/Projects.css";

// Import your project images
import project1 from "../assets/projects/project1.png";
import project2 from "../assets/projects/project2.png";
import project3 from "../assets/projects/project3.png";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Sample Project",
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
      image: project1,
    },
    {
      id: 2,
      title: "Sample Project 2",
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
      image: project2,
    },
    {
      id: 3,
      title: "Sample Project 3",
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
      image: project3,
    },
  ];

  return (
    <div className="projects-container">
      {/* Heading */}
      <div className="projects-header">
        <h2 className="projects-title-light">Our</h2>
        <h2 className="projects-title-dark">Projects</h2>
      </div>

      {/* Project List */}
      <div className="projects-list">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <button className="project-btn">VIEW MORE →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
