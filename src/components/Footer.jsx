import React from "react";
import { personalInfo } from "../data/projectsData";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import "../styles/Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>Bizualem Tesfa Ayele</h3>
            <p>MERN Stack Developer & Software Engineering Student</p>
          </div>

          <div className="social-links">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>
            <a href={`mailto:${personalInfo.email}`}>
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Bizualem Tesfa Ayele. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
