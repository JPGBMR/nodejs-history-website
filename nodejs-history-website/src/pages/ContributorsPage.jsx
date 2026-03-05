import React from 'react';
import ContributorCard from '../components/ContributorCard/ContributorCard';
import { contributorsData } from '../data/contributors';
import './ContributorsPage.css';

function ContributorsPage() {
  return (
    <div className="page contributors-page">
      <div className="container">
        <div className="page-header">
          <h1>Key Contributors</h1>
          <p>
            Node.js would not exist without the dedication and vision of these 
            incredible individuals. From the original creator to the maintainers 
            of today, meet the people who built the Node.js ecosystem.
          </p>
        </div>
        <div className="contributors-grid">
          {contributorsData.map((contributor) => (
            <ContributorCard
              key={contributor.id}
              name={contributor.name}
              role={contributor.role}
              avatar={contributor.avatar}
              contribution={contributor.contribution}
              description={contributor.description}
              twitter={contributor.twitter}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContributorsPage;