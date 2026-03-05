import React from 'react';
import { timelineData } from '../../data/timeline';
import './Timeline.css';

function Timeline() {
  return (
    <div className="timeline">
      <div className="timeline-line"></div>
      {timelineData.map((item, index) => (
        <div 
          key={item.version} 
          className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
        >
          <div className="timeline-node">
            <span className="node-dot"></span>
          </div>
          <div className="timeline-card">
            <div className="card-header">
              <span className="version">v{item.version}</span>
              <span className="date">{item.date}</span>
            </div>
            <h3 className="title">{item.title}</h3>
            <p className="description">{item.description}</p>
            {item.highlights && item.highlights.length > 0 && (
              <ul className="highlights">
                {item.highlights.map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Timeline;