import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'Bulma', 'Tailwind CSS']
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express', 'MongoDB', 'MySQL', 'Python', 'Django']
    },
    {
      title: 'Tools & Others',
      skills: ['Git', 'GitHub', 'Webpack', 'VS Code', 'Figma', 'Responsive Design']
    }
  ];

  return (
    <section id="skills" className="skills reveal fade-left">
      <div className="container">
        <h2 className="section-title">
          <span>02.</span> My Skills
        </h2>

        <div className="skills-container">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card">
              <h3 className="skill-category-title">{category.title}</h3>
              <ul className="skill-list">
                {category.skills.map((skill, i) => (
                  <li key={i} className="skill-item">
                    <span className="skill-icon">▹</span> {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
