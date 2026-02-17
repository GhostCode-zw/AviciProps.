import React, { useState, useEffect } from 'react';
import './OurProperties.css';
import ModernApartmentImg from '../assets/ModernApartment.jpeg';
import LuxuryVillaImg from '../assets/LuxuryVilla.jpeg';
import BusinessHubImg from '../assets/BusinessHub.jpeg';

const propertyData = [
  { id: 1, title: 'Luxury Villa', location: 'Borrowdale', price: '$450,000', img: LuxuryVillaImg },
  { id: 2, title: 'Modern Apartment', location: 'Avondale', price: '$120,000', img: ModernApartmentImg },
  { id: 3, title: 'Commercial Hub', location: 'CBD', price: '$850,000', img: BusinessHubImg },
  // Add more as needed
];

const OurProperties = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % propertyData.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="properties-section">
      <div className="info-panel-glass">
        <h2 className="panel-title">Zimbabwe's Premier Property Developers</h2>
        <p className="panel-text">
          Avici Props, established in 2007, is at the forefront of master planning 
          and sustainably built residential communities in the Greater Harare Area.
        </p>
        <button className="mac-link-btn">MORE ABOUT US <span>→</span></button>
      </div>

      <div className="stage-manager-carousel">
        {propertyData.map((prop, index) => {
          let position = "side";
          if (index === activeIndex) position = "center";
          if (index < activeIndex) position = "left";
          if (index > activeIndex) position = "right";

          return (
            <div 
              key={prop.id} 
              className={`prop-card ${position}`}
              onClick={() => setActiveIndex(index)}
            >
              <img src={prop.img} alt={prop.title} />
              <div className="card-glass-footer">
                <h4>{prop.title}</h4>
                <span>{prop.price}</span>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="carousel-dots">
        {propertyData.map((_, i) => (
          <div 
            key={i} 
            className={`dot ${i === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default OurProperties;