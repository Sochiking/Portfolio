import React from "react";
import { motion } from "framer-motion"; // ✅ Import Framer Motion
import "./AboutSection.css";
import pic from "../pic.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="about-container">
      {/* Background light effect with animation */}
      <motion.div
        className="about-background-light light-left"
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      <motion.div
        className="about-background-light light-right"
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      {/* Header */}
      <motion.div
        className="about-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false }} // 👈 always animate when scrolling into view
      >
        <h2>About Me</h2>
        <p>✨ Transforming ideas into digital experiences ✨</p>
      </motion.div> 


      <div className="div">
        
      </div>


      {/* Content */}
      <div className="about-content">
        {/* Text Animation */}
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false }} // 👈 re-triggers every scroll
        >
          <h3>
            Hello, I'm <br />
            Sochima Samuel
          </h3>
          <p>
            I’m a Front-End Developer who loves bringing ideas to life through
            interactive and user-friendly websites. I enjoy blending design with
            functionality to create digital experiences that feel smooth and
            enjoyable. Always curious and eager to learn, I keep exploring new
            tools and technologies to make my work even better.
          </p>
          <div className="about-buttons">
            <motion.button
              className="btn primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download CV <i className="fas fa-download"></i>
            </motion.button>
            <motion.button
              className="btn secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects <i className="fas fa-code"></i>
            </motion.button>
          </div>
        </motion.div>

        {/* Image Animation */}
        <motion.div
          className="about-image-wrapper"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false }} // 👈 re-triggers every scroll
        >
          <img
            src={pic}
            alt="Sochima Samuel"
            className="about-image"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
