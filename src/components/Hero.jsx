import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container animate-fade-in">
        <div className="hero-text-content">
          <p className="hero-greeting">Hi, I am </p>
          <h1 className="hero-name">Hemasri Selvarajan.</h1>
          <h3 className="hero-role">Learning today, building tomorrow.</h3>
          <p className="hero-desc">
            Hi, I'm a Computer Science and Engineering student and an aspiring Full Stack Developer.
            I am passionate about building modern, responsive, and user-friendly web applications.
            I enjoy learning new technologies and continuously improving my development skills.
            My goal is to create efficient digital solutions that solve
            real-world problems and deliver great user experiences.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">Check out my work!</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
        </div>
        <div className="hero-image-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <img src="/profile.jpg" alt="Hemasri Selvarajan" className="hero-profile-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
