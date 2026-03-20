import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-logo">
            Dev<span>Portfolio</span>
          </div>
          <p className="footer-text">
            Building digital products, brands, and experience.
          </p>
          <div className="social-links">
            <a href="https://github.com/hemasri-dev" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/hemasri-selvarajan-9441ba3a5" target="_blank" rel="noreferrer">LinkedIn</a>
            {/* <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a> */}
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Hemasri. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
