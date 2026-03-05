import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand-icon">⬢</span>
            <span>Node.js History</span>
          </div>
          <p className="footer-tagline">
            Documenting the journey of Node.js from its inception to modern day.
          </p>
          <div className="footer-links">
            <a href="https://nodejs.org" target="_blank" rel="noopener noreferrer">
              Official Website
            </a>
            <a href="https://github.com/nodejs" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://nodejs.org/en/blog/" target="_blank" rel="noopener noreferrer">
              Blog
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Node.js History. This is an unofficial fan site.</p>
          <p>Node.js is a trademark of Joyent, Inc.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;