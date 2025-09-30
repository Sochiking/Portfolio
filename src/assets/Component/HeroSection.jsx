import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./HeroSection.css";
import gifs from "../gifs.gif";

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="hero-container">
      {/* Background light effect */}
      <motion.div
        className="background-light"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.7, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      {/* Fixed Navbar */}
      <motion.nav
        className="navbar fixed-top"
        initial={{ y: -80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="navbar-brand">Sochi-Tech</div>
        <ul className="navbar-links">
          <li><a href="/home" className="nav-link">Home</a></li>
          <li><a href="/about" className="nav-link">About</a></li>
          <li><a href="/portfolio" className="nav-link">Portfolio</a></li>
          <li><a href="/contact" className="nav-link">Contact</a></li>
        </ul>
      </motion.nav>

      <header className="hero-content">
        <motion.div
          className="text-content"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.p
            className="sub-heading"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: false }}
          >
            ✨ Ready to Innovate ✨
          </motion.p>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: false }}
          >
            Frontend <br /> Developer
          </motion.h1>

          <motion.p
            className="tagline"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: false }}
          >
            Software Engineer & Graphics Designer
          </motion.p>

          <motion.p
            className="description"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: false }}
          >
            Crafting seamless web experiences with a blend of creativity and code,
            Building Innovative, Functional, and User-Friendly Websites for Smarter
            Digital Solutions, “Innovative, Functional, and User-Friendly Websites —
            Designed to Power Your Digital Future.”
          </motion.p>

          <motion.div
            className="tech-stack"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
            viewport={{ once: false }}
          >
            <span className="tech-badge">React</span>
            <span className="tech-badge">Javascript</span>
            <span className="tech-badge">Node.js</span>
            <span className="tech-badge">Tailwind</span>
          </motion.div>

          <motion.div
            className="action-buttons"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            viewport={{ once: false }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn primary"
            >
              Projects →
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn secondary"
            >
              Contact ✉
            </motion.button>
          </motion.div>

          <motion.div
            className="social-icons"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            viewport={{ once: false }}
          >
            <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
            <a href="#" className="social-link"><i className="fab fa-github"></i></a>
            <a href="#" className="social-link"><i className="fab fa-instagram"></i></a>
          </motion.div>
        </motion.div>

        <motion.div
          className="image-content"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.img
            src={gifs}
            alt="Developer GIF"
            className="developer-gif"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 100 }}
          />
        </motion.div>
      </header>
    </div>
  );
};

export default HeroSection;

