// ContactSection.jsx
import React from "react";
import { motion } from "framer-motion"; // ✅ Import Framer Motion
import "./ContactSection.css"; // Make sure this path is correct

const ContactSection = () => {
  return (
    <section className="contact-section-container">
      {/* Header */}
      <motion.header
        className="contact-section-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false }}
      >
        <h1>Contact Me</h1>
        <p>Got a question? Send me a message, and I'll get back to you soon.</p>
      </motion.header>

      {/* Content */}
      <div className="contact-section-content">
        <ContactForm />
        <CommentsSection />
      </div>
    </section>
  );
};

const ContactForm = () => {
  return (
    <motion.div
      className="contact-form-wrapper"
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false }}
    >
      {/* Form Card */}
      <motion.div
        className="contact-card get-in-touch-card"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        <h2>Get In Touch</h2>
        <p>Have something to discuss? Send me a message and let's talk.</p>
        <div className="input-group">
          <label htmlFor="your-name">Your Name</label>
          <input type="text" id="your-name" placeholder="Enter your name" />
        </div>
        <div className="input-group">
          <label htmlFor="your-email">Your Email</label>
          <input type="email" id="your-email" placeholder="Enter your email" />
        </div>
        <div className="input-group">
          <label htmlFor="your-message">Your Message</label>
          <textarea
            id="your-message"
            placeholder="Write your message here..."
          ></textarea>
        </div>
        <motion.button
          className="contact-button send-message-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Send Message
        </motion.button>
      </motion.div>

      {/* Social Links Card */}
      <motion.div
        className="contact-card connect-with-me-card"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: false }}
      >
        <h2>Connect With Me</h2>
        <div className="social-links">
          {[
            {
              href: "https://www.linkedin.com/in/sochi-samuel-b41878363",
              text: "Let's Connect on LinkedIn",
            },
          
           
            { href: "https://github.com/Sochiking", text: "Github" },
            {
              href: "https://wa.me/2348143817466",
              text: "WhatsApp",
            },
          ].map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, color: "#00aced" }}
            >
              {link.text}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const CommentsSection = () => {
  return (
    <motion.div
      className="comments-section-wrapper"
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false }}
    >
      {/* New Comment Form */}
      <motion.div
        className="contact-card comments-card"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        <h2>Comments (1)</h2>
        <div className="input-group">
          <label htmlFor="commenter-name">Name*</label>
          <input
            type="text"
            id="commenter-name"
            placeholder="Enter your name"
          />
        </div>
        <div className="input-group">
          <label htmlFor="comment-message">Message*</label>
          <textarea
            id="comment-message"
            placeholder="Write your message here..."
          ></textarea>
        </div>
        <div className="input-group">
          <label>Profile Photo (optional)</label>
          <div className="profile-photo-upload">
            <motion.button
              className="contact-button choose-photo-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Choose Profile Photo
            </motion.button>
            <span>Max file size 5MB</span>
          </div>
        </div>
        <motion.button
          className="contact-button post-comment-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Post Comment
        </motion.button>
      </motion.div>

      {/* Existing Comment */}
      <motion.div
        className="contact-card existing-comment-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        <div className="comment-header">
          <div className="comment-avatar"></div>
          <span className="comment-author">Zino</span>
        </div>
        <p className="comment-text">Are you in hiding?</p>
      </motion.div>
    </motion.div>
  );
};

export default ContactSection;
