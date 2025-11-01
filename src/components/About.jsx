import React from "react";
// import { personalInfo } from "../public/resume";
import "../styles/About.css";
import me from "../assets/hero.png"

const About = () => {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySql",
    "Git",
    "RESTful APIs",
    "Responsive Design",
    "Problem Solving",
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <div className="about-text">
            <div className="about-description">
              <p>
                I'm a passionate MERN Stack Developer currently pursuing my
                Bachelor's degree in Software Engineering at Bahir Dar
                University. Certified from Evangadi with comprehensive training
                in modern web development technologies.
              </p>
              <p>
                I love turning complex problems into simple, beautiful, and
                intuitive solutions. When I'm not coding, you can find me
                exploring new technologies, contributing to open-source
                projects, or expanding my knowledge in software architecture.
              </p>
            </div>

            <div className="education">
              <h3>Education</h3>
              <div className="education-item">
                <h4>Bachelor of Science in Software Engineering</h4>
                <p className="institution">Bahir Dar University</p>
                <p className="duration">2021 - 2025 (4th Year)</p>
              </div>
              <div className="education-item">
                <h4>MERN Stack Development Certification</h4>
                <p className="institution">Evangadi, Inc.</p>
                <p className="duration">2024</p>
              </div>
            </div>

            <div className="skills">
              <h3>Technical Skills</h3>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* <a href={personalInfo.resume} download className="btn btn-primary">
              Download Resume
            </a> */}
            <a href="/resume.pdf" download className="btn btn-primary">
              Download Resume
            </a>
          </div>

          <div className="about-image">
            <div className="image-container">
              <div className="my_image">
                <span>
                  <img src={me} alt="" loading="lazy" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
