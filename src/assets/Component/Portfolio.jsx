import React, { useState } from "react";
import "./Portfolio.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faCertificate,
  faWrench,
  faDatabase,
  faLayerGroup,
  faBolt,
  faSlidersH,
} from "@fortawesome/free-solid-svg-icons";
import {
  faHtml5,
  faCss3Alt,
  faJsSquare,
  faReact,
  faNodeJs,
  faBootstrap,
  faGitAlt,
} from "@fortawesome/free-brands-svg-icons";

// Import Framer Motion
import { motion } from "framer-motion";

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("Projects");

  const projectData = [
    {
      title: "E.Commerce Website",
      description:
        "Matrics Kitchen is an e-commerce website that offers a wide range of kitchen appliances and accessories. Built with ReactJS and CSS, it provides a seamless shopping experience with features like product search, filtering, and a secure checkout process.",
      liveDemo: "https://matrics-kitchen.vercel.app/",
      details: "#",
      image: "/work.png",
    },
    {
      title: "A Static website",
      description:
        "Dash is a sleek and modern static website template designed for tech startups and SaaS companies. Built with React  and Css, This was my first project",
      liveDemo: "#",
      details: "#",
      image: "/dash.png",
    },
    {
      title: "Calculator App",
      description:
        "A simple and intuitive calculator app built with ReactJS and CSS. It supports basic arithmetic operations, percentage calculations, and has a clean user interface for easy usability.",
      liveDemo: "#",
      details: "#",
      image: "/calc.png",
    },
  ];

  const certificateData = [
    { id: 1, image: "https://via.placeholder.com/400x300?text=Certificate+1" },
    { id: 2, image: "https://via.placeholder.com/400x300?text=Certificate+2" },
    { id: 3, image: "https://via.placeholder.com/400x300?text=Certificate+3" },
    { id: 4, image: "https://via.placeholder.com/400x300?text=Certificate+4" },
    { id: 5, image: "https://via.placeholder.com/400x300?text=Certificate+5" },
    { id: 6, image: "https://via.placeholder.com/400x300?text=Certificate+6" },
  ];

  const techStackData = [
    { name: "HTML", icon: faHtml5 },
    { name: "CSS", icon: faCss3Alt },
    { name: "JavaScript", icon: faJsSquare },
    { name: "Tailwind CSS", icon: faCss3Alt },
    { name: "ReactJS", icon: faReact },
    { name: "Vite", icon: faBolt },
    { name: "Node JS", icon: faNodeJs },
    { name: "Bootstrap", icon: faBootstrap },
    { name: "Firebase", icon: faDatabase },
    { name: "Material UI", icon: faLayerGroup },
    { name: "Vercel", icon: faGitAlt },
    { name: "SwiperJs", icon: faSlidersH },
  ];

  return (
    <section className="portfolio-showcase">
      <div className="container">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Portfolio Showcase
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Explore my journey through projects, certifications, and technical
          expertise. Each section represents a milestone in my continuous
          learning path.
        </motion.p>

        {/* Tabs */}
        <motion.div
          className="tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <button
            className={activeTab === "Projects" ? "active" : ""}
            onClick={() => setActiveTab("Projects")}
          >
            <FontAwesomeIcon icon={faCode} /> Projects
          </button>
          <button
            className={activeTab === "Certificates" ? "active" : ""}
            onClick={() => setActiveTab("Certificates")}
          >
            <FontAwesomeIcon icon={faCertificate} /> Certificates
          </button>
          <button
            className={activeTab === "Tech Stack" ? "active" : ""}
            onClick={() => setActiveTab("Tech Stack")}
          >
            <FontAwesomeIcon icon={faWrench} /> Tech Stack
          </button>
        </motion.div>

        {/* Content */}
        <div className="tab-content">
          {activeTab === "Projects" && (
            <motion.div
              className="projects-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {projectData.map((project, index) => (
                <motion.div
                  className="project-card"
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-links">
                    <motion.a
                      href={project.liveDemo}
                      className="btn"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Project
                    </motion.a>
                    
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "Certificates" && (
            <motion.div
              className="certificates-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {certificateData.map((cert, index) => (
                <motion.div
                  className="certificate-card"
                  key={cert.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <img
                    src={cert.image}
                    alt={`Certificate ${cert.id}`}
                    className="certificate-image"
                  />
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "Tech Stack" && (
            <motion.div
              className="tech-stack-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {techStackData.map((tech, index) => (
                <motion.div
                  className="tech-item"
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.4 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <FontAwesomeIcon icon={tech.icon} className="tech-icon-fa" />
                  <span>{tech.name}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
