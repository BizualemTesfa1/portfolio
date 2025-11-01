import React from "react";
import { personalInfo } from "../data/projectsData";
import biz_img from "../assets/biz.jpg"
import "../styles/Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1>
            Hi, I'm <span className="highlight">{personalInfo.name}</span>
          </h1>
          <h2>{personalInfo.title}</h2>
          <p>
            A passionate MERN Stack Developer and 4th year Software Engineering
            student at Bahir Dar University. I build amazing digital experiences
            with modern technologies.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="image">
            <span>
              <img src={biz_img} alt="" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
