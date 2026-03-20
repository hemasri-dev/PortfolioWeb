import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const projectsData = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'This is a modern, single-page React frontend application for an e-commerce store branded as "AuraShop". It is designed to be fully functional on the client side, utilizing a mock data source for products and providing a smooth, interactive user experience without requiring full page reloads.',
      tech: ['React', 'React Context API', 'Node.js', 'Vanilla CSS'],
      github: 'https://github.com/hemasri-dev/E-commerce',
      demo: 'https://hemasri-dev.github.io/E-commerce/'
    },
    {
      id: 2,
      title: 'Fruits Benefits',
      description: 'A responsive Bootstrap 5 webpage showcasing three fruits (Apple, Banana, Mango) with their health benefits. Each fruit is displayed in a card with an image, description, and "Read more" button. Uses a purple gradient background and adapts to different screen sizes.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap5'],
      github: 'https://github.com/hemasri-dev/Fruits',
      demo: 'https://hemasri-dev.github.io/Fruits/'
    },
    {
      id: 3,
      title: 'Web Developer Internship | Cognifyz',
      description: 'This website is a clean, informative landing page for Cognifyz Technologies’ web developer internship, highlighting program benefits, qualifications, and contact details to attract and guide potential applicants.',
      tech: ['HTML', 'JavaScript', 'CSS', 'Bootstrap', 'jQuery'],
      github: 'https://github.com/hemasri-dev/internwebsite',
      demo: 'https://hemasri-dev.github.io/internwebsite/'
    }
  ];

  const filterOptions = ['All', 'React', 'JavaScript', 'HTML/CSS'];

  const filteredProjects = projectsData.filter(project => {
    if (filter === 'All') return true;
    if (filter === 'HTML/CSS') {
      return project.tech.some(t => t.includes('HTML') || t.includes('CSS'));
    }
    if (filter === 'React') {
      return project.tech.some(t => t.includes('React'));
    }
    return project.tech.includes(filter);
  });

  return (
    <section id="projects" className="projects reveal">
      <div className="container">
        <h2 className="section-title">
          <span>03.</span> Some Things I've Built
        </h2>

        <div className="project-filters">
          {filterOptions.map(option => (
            <button 
              key={option} 
              className={`filter-btn ${filter === option ? 'active' : ''}`}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-content">
                <div className="project-top">
                  <div className="folder-icon">📁</div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub Link">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    </a>
                    <a href={project.demo} target="_blank" rel="noreferrer" aria-label="External Link">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                  </div>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <div className="project-description">
                  <p>{project.description}</p>
                </div>
              </div>
              <ul className="project-tech-list">
                {project.tech.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
