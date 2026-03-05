import React from 'react';
import Timeline from '../components/Timeline/Timeline';
import './TimelinePage.css';

function TimelinePage() {
  return (
    <div className="page timeline-page">
      <div className="container">
        <div className="page-header">
          <h1>Node.js Release Timeline</h1>
          <p>
            Follow the evolution of Node.js from its humble beginnings to the powerful 
            runtime it is today. Each release brought new features, performance improvements, 
            and exciting possibilities for developers.
          </p>
        </div>
        <Timeline />
      </div>
    </div>
  );
}

export default TimelinePage;