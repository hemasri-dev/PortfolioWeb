import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about reveal">
      <div className="container">
        <h2 className="section-title">
          <span>01.</span> About Me
        </h2>

        <div className="about-content">
          <div className="about-text">
            <p>
              I am a passionate and dedicated Computer Science student with a
              strong interest in backend development and web application development.
              I have hands-on experience working with Python and Django, along with
              MySQL for efficient data management.
            </p>
            <p>
              I have successfully completed an internship where I worked on real-world tasks and
              progressed through multiple levels, gaining practical exposure to software development
              practices. During this internship, I developed problem-solving skills, improved my
              coding ability, and gained experience in building functional and user-focused applications.
            </p>
            <p>
              I have also developed projects such as a Job Board for College Internships,
              where I implemented backend logic, database integration, and user interaction features.
            </p>
          </div>

          <div className="about-image">
            <div className="image-wrapper">

              <img src="/girl_coding.png" alt="Girl coding illustration" className="about-profile-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
