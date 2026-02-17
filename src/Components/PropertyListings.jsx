import React from 'react';
import './PropertyListings.css';
import FlatGarden from '../assets/FlatGarden.jpeg';
import MansionValley from '../assets/MansionValley.jpeg';
import Luxury from '../assets/Luxury.jpeg';
import Cormecial from '../assets/Cormecial.png';



const listings = [
  { id: 1, title: 'Mandimba Park Garden Flat', price: '$125,000', beds: 3, baths: 2, sqft: '1,200', tag: 'For Sale', location: 'Mandimba Park', img: FlatGarden },
  { id: 2, title: 'THe Valley Mansion', price: '$450,000', beds: 4, baths: 3, sqft: '3,500', tag: 'New Construction', location: 'The Valley Properties', img: MansionValley },
  { id: 3, title: 'Bradly Heights Villa', price: '$950,000', beds: 5, baths: 5, sqft: '5,200', tag: 'Luxury', location: 'Bradley Heights', img: Luxury  },
  { id: 4, title: 'TThe Vilage Shop', price: '$850,000', beds: 0, baths: 2, sqft: '4,000', tag: 'Commercial', location: 'Dananai', img: Cormecial },
];

const PropertyListings = ({ keyword = '', category = '', location = '' }) => {
  
  // Filter listings based on search criteria
  const filteredListings = listings.filter(item => {
    // Keyword search - matches title or tag
    if (keyword) {
      const keywordLower = keyword.toLowerCase();
      const titleMatch = item.title.toLowerCase().includes(keywordLower);
      const tagMatch = item.tag.toLowerCase().includes(keywordLower);
      if (!titleMatch && !tagMatch) return false;
    }
    
    // Category filter - matches property type in title or tag
    if (category) {
      const categoryLower = category.toLowerCase();
      const titleMatch = item.title.toLowerCase().includes(categoryLower);
      const tagMatch = item.tag.toLowerCase().includes(categoryLower);
      if (!titleMatch && !tagMatch) return false;
    }
    
    // Location filter
    if (location) {
      const locationLower = location.toLowerCase();
      const locationMatch = item.location.toLowerCase().includes(locationLower);
      if (!locationMatch) return false;
    }
    
    return true;
  });

  const displayListings = filteredListings.length > 0 ? filteredListings : listings;

  return (
    <section className="listings-section">
      <div className="listings-header">
        <span className="listing-label">Our Listings</span>
        <h2 className="listing-title">Find Home Listing</h2>
      </div>

      <div className="listings-grid">
        {displayListings.map((item) => (
          <div key={item.id} className="listing-card">
            <div className="image-container">
              <img src={item.img} alt={item.title} />
              <div className="status-tag">{item.tag}</div>
              <button className="heart-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
              <div className="price-overlay">
                <span>{item.price}</span>
              </div>
            </div>

            <div className="card-details">
              <h3 className="property-name">{item.title}</h3>
              <div className="property-specs">
                <span>🛏 {item.beds} Beds</span>
                <span>🚿 {item.baths} Baths</span>
                <span>📐 {item.sqft} sqft</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PropertyListings;
