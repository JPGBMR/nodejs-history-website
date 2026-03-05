import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const stats = [
    { value: '15+', label: 'Years of History' },
    { value: '50+', label: 'Major Releases' },
    { value: '10K+', label: 'Core Contributors' },
    { value: '100M+', label: 'Weekly Downloads' }
  ];

  const features = [
    {
      title: 'Timeline',
      description: 'Explore the complete history of Node.js releases from version 0.1 to the present day.',
      icon: '📅',
      link: '/timeline'
    },
    {
      title: 'Contributors',
      description: 'Meet the brilliant minds who built and continue to maintain the Node.js ecosystem.',
      icon: '👥',
      link: '/contributors'
    },
    {
      title: 'Blog',
      description: 'Read in-depth articles about Node.js history, developments, and best practices.',
      icon: '📝',
      link: '/blog'
    }
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-logo">⬢</div>
          <h1 className="hero-title">Node.js History</h1>
          <p className="hero-tagline">
            Explore the journey of Node.js from its creation in 2009 to becoming the world's most popular JavaScript runtime.
          </p>
          <div className="hero-buttons">
            <Link to="/timeline" className="btn">Explore Timeline</Link>
            <Link to="/contributors" className="btn btn-outline">Meet Contributors</Link>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Discover Node.js</h2>
          <p className="section-subtitle">
            Dive into the history, the people, and the innovations that shaped modern JavaScript development.
          </p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <Link key={index} to={feature.link} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <span className="feature-link">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <h2 className="section-title">What is Node.js?</h2>
            <p>
              Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. 
              It uses an event-driven, non-blocking I/O model that makes it lightweight 
              and efficient, perfect for data-intensive real-time applications that run 
              across distributed devices.
            </p>
            <p>
              Originally released by Ryan Dahl in 2009, Node.js has grown to become one 
              of the most influential technologies in modern web development, powering 
              everything from small startups to enterprise-scale applications at companies 
              like Netflix, Uber, and LinkedIn.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;