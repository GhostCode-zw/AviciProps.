import React from 'react';
import './ExploreTypes.css';

const propertyTypes = [
  { id: 1, name: 'Commercial', count: 6, icon: '🏢' },
  { id: 2, name: 'Warehouse', count: 6, icon: '📦' },
  { id: 3, name: 'Villa', count: 6, icon: '🏠' },
  { id: 4, name: 'Apartment', count: 6, icon: '🏙️' },
  { id: 5, name: 'Homestay', count: 6, icon: '🏘️' },
];

const ExploreTypes = () => {
  return (
    <section className="explore-section">
      <div className="section-header">
        <p className="sub-tag">Property By Requirement</p>
        <h2 className="section-title">
          Explore Apartment <span className="highlight">Types</span>
        </h2>
      </div>

      <div className="types-grid">
        {propertyTypes.map((type) => (
          <div key={type.id} className="type-card">
            <div className="icon-wrapper">
              <span className="type-emoji">{type.icon}</span>
            </div>
            <h3 className="type-name">{type.name}</h3>
            <p className="property-count">{type.count} Properties</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreTypes;