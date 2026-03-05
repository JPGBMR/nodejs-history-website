import React from 'react';
import './ContributorCard.css';

function ContributorCard({ name, role, avatar, contribution, description, twitter }) {
  return (
    <div className="contributor-card">
      <div className="contributor-avatar">
        {avatar ? (
          <img src={avatar} alt={name} />
        ) : (
          <span className="avatar-placeholder">
            {name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </span>
        )}
      </div>
      <div className="contributor-info">
        <h3 className="contributor-name">{name}</h3>
        <span className="contributor-role">{role}</span>
        <p className="contributor-description">{description}</p>
        <div className="contribution-badge">
          <span className="badge-label">Key Contribution</span>
          <span className="badge-value">{contribution}</span>
        </div>
        {twitter && (
          <a 
            href={`https://twitter.com/${twitter}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="twitter-link"
          >
            @{twitter}
          </a>
        )}
      </div>
    </div>
  );
}

export default ContributorCard;