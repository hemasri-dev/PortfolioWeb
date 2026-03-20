import React from 'react';
import './Certificates.css';

const Certificates = () => {
  const achievements = [
    {
      id: 1,
      title: 'Web Development Internship',
      issuer: 'Cognifyz Technologies',
      date: '2026',
      icon: '💻',
      description: 'Completed a one-month internship at Cognifyz Technologies, gaining practical experience in building responsive web applications. Enhanced skills in HTML, CSS, and JavaScript through real-time tasks and projects.',
    },
    {
      id: 2,
      title: 'Full-Stack Development Bootcamp',
      issuer: 'OrionShift Private Limited',
      date: '2025',
      icon: '🚀',
      description: 'Completed an intensive full-stack development bootcamp covering modern technologies such as HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, Python, and Django. Gained hands-on experience in building and deploying scalable web applications. Strengthened practical skills in real-world development practices and full-stack architecture.'
    },
    {
      id: 3,
      title: 'Design and Implementation of Human-Computer Interfaces',
      issuer: 'National Programme on Technology Enhanced Learning (NPTEL)',
      date: '2025',
      icon: '✨',
      description: 'Successfully completed a course on design and implementation human-computer interfaces and scored 76%. Developed skills in interface design, prototyping, and improving user interaction for better usability.'

    },
    {
      id: 4,
      title: 'Human Computer Interaction',
      issuer: 'National Programme on Technology Enhanced Learning (NPTEL)',
      date: '2025',
      icon: '🎨',
      description: 'Completed a certification in Human Computer Interaction and scored 90%, focusing on designing user-friendly and interactive systems. Gained knowledge of usability principles, user experience design, and interface evaluation techniques.',
    },
    {
      id: 5,
      title: 'Programming Fundamentals Certification (Python, C, Java)',
      issuer: 'Coursera',
      date: '2024',
      icon: '📜',
      description: 'Completed multiple programming courses covering Python, C, and Java. Developed strong coding, logical thinking, and problem-solving skills through hands-on practice.',
    },
    {
      id: 6,
      title: 'Coding Competition',
      issuer: 'AVC Engineering College',
      date: '2025',
      icon: '🏆',
      description: 'Secured second place in an inter-college coding competition. Demonstrated strong problem-solving skills and coding efficiency under pressure.'
    }
  ];

  return (
    <section id="certificates" className="certificates reveal">
      <div className="container">
        <h2 className="section-title">
          <span>04.</span> Certificates & Achievements
        </h2>

        <div className="timeline">
          {achievements.map((item, index) => (
            <div key={item.id} className="timeline-item" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="timeline-dot"></div>
              <div className="certificate-card">
                <div className="certificate-top">
                  <div className="award-icon">{item.icon}</div>
                  <span className="date-badge">{item.date}</span>
                </div>
                <h3 className="certificate-title">{item.title}</h3>
                <p className="certificate-issuer">{item.issuer}</p>
                <div className="certificate-description">
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
