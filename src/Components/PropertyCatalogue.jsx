import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './PropertyCatalogue.css';
import Villa1Img from '../assets/Villa1.jpeg';
import Villa2Img from '../assets/Villa2.jpeg';
import Villa3Img from '../assets/Villa3.jpeg';
import Villa4Img from '../assets/Villa4.jpeg';
import Villa5Img from '../assets/Villa5.jpeg';
import Villa6Img from '../assets/Villa6.jpeg';
import LuxuryVillaImg from '../assets/LuxuryVilla.jpeg';
import Apartment1Img from '../assets/Apartment1.jpeg';
import Apartment2Img from '../assets/Apartment2.jpeg';
import Apartment3Img from '../assets/Apartment3.jpeg';
import Apartment4Img from '../assets/Apartment4.jpeg';
import Apartment5Img from '../assets/Apartment5.jpeg';
import Apartment6Img from '../assets/Apartment6.jpeg';
// Residential property images
import BradleyHouseImg from '../assets/BradleyHouse.jpeg';
import DananaiHouseImg from '../assets/DananaiHouse.jpeg';
import GardenFlatsImg from '../assets/Garden Flats.jpeg';
import ModernApartmentImg from '../assets/ModernApartment.jpeg';
import ValleyHouseImg from '../assets/ValleyHouse.jpeg';
import MansionValleyImg from '../assets/MansionValley.jpeg';
import FlatGardenImg from '../assets/FlatGarden.jpeg';
// Luxury property images
import LuxuryImg from '../assets/Luxury.jpeg';

const propertyData = [
  { 
    id: 1, 
    category: 'Villa', 
    project: 'Pokugara', 
    title: 'Luxury Villa Estate', 
    price: '$850,000', 
    img: Villa1Img,
    description: 'Stunning luxury villa with panoramic views, featuring modern architecture and premium finishes throughout.',
    bedrooms: 5,
    bathrooms: 4,
    sqft: '4,500',
    location: 'Pokugara, Harare',
    features: ['Swimming Pool', 'Home Theater', 'Smart Home', 'Wine Cellar', 'Garden']
  },
  { 
    id: 2, 
    category: 'Villa', 
    project: 'Borrowdale', 
    title: 'Modern Family Villa', 
    price: '$650,000', 
    img: Villa2Img,
    description: 'Spacious family home with open-plan living, perfect for modern lifestyles in a serene neighborhood.',
    bedrooms: 4,
    bathrooms: 3,
    sqft: '3,200',
    location: 'Borrowdale, Harare',
    features: ['Garden', 'Garage', 'Security System', 'Solar Heating']
  },
  { 
    id: 3, 
    category: 'Villa', 
    project: 'The Hills', 
    title: 'Executive Villa', 
    price: '$1,200,000', 
    img: Villa3Img,
    description: 'Prestigious executive residence offering the ultimate in luxury living with breathtaking golf course views.',
    bedrooms: 6,
    bathrooms: 5,
    sqft: '6,000',
    location: 'The Hills, Harare',
    features: ['Golf Course View', 'Infinity Pool', 'Private Gym', 'Staff Quarters', 'Elevator']
  },
  { 
    id: 4, 
    category: 'Villa', 
    project: 'Millennium Heights', 
    title: 'Premium Villa Residence', 
    price: '$750,000', 
    img: Villa4Img,
    description: 'Elegant villa with contemporary design, featuring high ceilings and floor-to-ceiling windows.',
    bedrooms: 4,
    bathrooms: 3,
    sqft: '3,500',
    location: 'Millennium Heights, Harare',
    features: ['Rooftop Terrace', 'Modern Kitchen', 'Home Office', 'EV Charging']
  },
  { 
    id: 5, 
    category: 'Villa', 
    project: 'Avondale', 
    title: 'Garden View Villa', 
    price: '$550,000', 
    img: Villa5Img,
    description: 'Charming villa surrounded by lush gardens, perfect for those who appreciate natural beauty.',
    bedrooms: 3,
    bathrooms: 2,
    sqft: '2,800',
    location: 'Avondale, Harare',
    features: ['Large Garden', 'Patio', 'BBQ Area', 'Storage Room']
  },
  { 
    id: 6, 
    category: 'Villa', 
    project: 'Pomona City', 
    title: 'Urban Villa Complex', 
    price: '$920,000', 
    img: Villa6Img,
    description: 'Contemporary urban villa with city views, combining luxury with convenient city access.',
    bedrooms: 5,
    bathrooms: 4,
    sqft: '4,200',
    location: 'Pomona City, Harare',
    features: ['City View', 'Rooftop Pool', 'Concierge', 'Underground Parking']
  },
  { 
    id: 7, 
    category: 'Villa', 
    project: 'Harare', 
    title: 'Luxury Villa Masterpiece', 
    price: '$1,500,000', 
    img: LuxuryVillaImg,
    description: 'An architectural masterpiece representing the pinnacle of luxury living in Zimbabwe.',
    bedrooms: 7,
    bathrooms: 6,
    sqft: '8,000',
    location: 'Harare City Center',
    features: ['Helipad', 'Tennis Court', 'Guest House', 'Wine Room', 'Smart Home', 'Infinity Pool']
  },
  { 
    id: 8, 
    category: 'Apartment', 
    project: 'Avici Heights', 
    title: 'Modern Apartment Suite', 
    price: '$280,000', 
    img: Apartment1Img,
    description: 'Contemporary apartment with stunning city views, featuring modern finishes and open-plan living.',
    bedrooms: 2,
    bathrooms: 2,
    sqft: '1,200',
    location: 'Avici Heights, Harare',
    features: ['City View', 'Balcony', 'Gym', '24/7 Security', 'Parking']
  },
  { 
    id: 9, 
    category: 'Apartment', 
    project: 'Eastview', 
    title: 'Luxury Penthouse Apartment', 
    price: '$450,000', 
    img: Apartment2Img,
    description: 'Exclusive penthouse with premium finishes, panoramic views, and private terrace.',
    bedrooms: 3,
    bathrooms: 3,
    sqft: '2,100',
    location: 'Eastview, Harare',
    features: ['Private Terrace', 'Smart Home', 'Concierge', 'Rooftop Access', 'Wine Storage']
  },
  { 
    id: 10, 
    category: 'Apartment', 
    project: 'The Towers', 
    title: 'Urban Living Apartment', 
    price: '$195,000', 
    img: Apartment3Img,
    description: 'Modern apartment in the heart of the city, perfect for young professionals.',
    bedrooms: 1,
    bathrooms: 1,
    sqft: '850',
    location: 'The Towers, Harare',
    features: ['City Center', 'Metro Access', 'Gym', 'Swimming Pool']
  },
  { 
    id: 11, 
    category: 'Apartment', 
    project: 'Riverside Flats', 
    title: 'Riverside Apartment', 
    price: '$320,000', 
    img: Apartment4Img,
    description: 'Peaceful apartment with river views, modern amenities, and spacious interiors.',
    bedrooms: 2,
    bathrooms: 2,
    sqft: '1,450',
    location: 'Riverside, Harare',
    features: ['River View', 'Garden Access', 'Parking', 'Security', 'Balcony']
  },
  { 
    id: 12, 
    category: 'Apartment', 
    project: 'Greystone', 
    title: 'Executive Apartment', 
    price: '$380,000', 
    img: Apartment5Img,
    description: 'Premium executive apartment with high-end finishes and premium building amenities.',
    bedrooms: 3,
    bathrooms: 2,
    sqft: '1,800',
    location: 'Greystone, Harare',
    features: ['High Floor', 'City Views', 'Private Parking', 'Doorman', 'Business Center']
  },
  { 
    id: 13, 
    category: 'Apartment', 
    project: 'Parkside', 
    title: 'Garden View Apartment', 
    price: '$265,000', 
    img: Apartment6Img,
    description: 'Bright and spacious apartment overlooking beautiful park gardens.',
    bedrooms: 2,
    bathrooms: 1,
    sqft: '1,100',
    location: 'Parkside, Harare',
    features: ['Park View', 'Balcony', 'Pet Friendly', 'Laundry', 'Storage']
  },
  // Residential Properties
  { 
    id: 14, 
    category: 'Residential', 
    project: 'Bradley Heights', 
    title: 'Bradley Family House', 
    price: '$420,000', 
    img: BradleyHouseImg,
    description: 'Beautiful family home in Bradley Heights with spacious rooms and a lovely garden.',
    bedrooms: 4,
    bathrooms: 3,
    sqft: '2,800',
    location: 'Bradley Heights, Harare',
    features: ['Garden', 'Garage', 'Security System', 'Solar Heating', 'Pet Friendly']
  },
  { 
    id: 15, 
    category: 'Residential', 
    project: 'Dananai Estate', 
    title: 'Dananai Comfort Home', 
    price: '$380,000', 
    img: DananaiHouseImg,
    description: 'Cozy residential home in Dananai estate, perfect for small families.',
    bedrooms: 3,
    bathrooms: 2,
    sqft: '2,200',
    location: 'Dananai Estate, Harare',
    features: ['Garden', 'Parking', 'Security', 'Quiet Neighborhood']
  },
  { 
    id: 16, 
    category: 'Residential', 
    project: 'Garden Flats', 
    title: 'Garden Flat Complex', 
    price: '$295,000', 
    img: GardenFlatsImg,
    description: 'Modern garden flats with shared amenities and beautiful landscaping.',
    bedrooms: 2,
    bathrooms: 2,
    sqft: '1,500',
    location: 'Garden Flats, Harare',
    features: ['Shared Garden', 'Parking', 'Security', 'Laundry Room']
  },
  { 
    id: 17, 
    category: 'Residential', 
    project: 'Modern Heights', 
    title: 'Modern Residential Home', 
    price: '$450,000', 
    img: ModernApartmentImg,
    description: 'Contemporary residential property with sleek design and modern amenities.',
    bedrooms: 4,
    bathrooms: 3,
    sqft: '3,000',
    location: 'Modern Heights, Harare',
    features: ['Smart Home', 'Garden', 'Garage', 'Security System', 'Solar Panels']
  },
  { 
    id: 18, 
    category: 'Residential', 
    project: 'The Valley', 
    title: 'Valley Family Residence', 
    price: '$520,000', 
    img: ValleyHouseImg,
    description: 'Stunning residence in The Valley with panoramic views and spacious living areas.',
    bedrooms: 5,
    bathrooms: 4,
    sqft: '3,800',
    location: 'The Valley, Harare',
    features: ['Mountain View', 'Large Garden', 'Swimming Pool', 'Garage', 'Security']
  },
  { 
    id: 19, 
    category: 'Residential', 
    project: 'Mansion Valley', 
    title: 'Mansion Valley Estate', 
    price: '$680,000', 
    img: MansionValleyImg,
    description: 'Luxurious residential estate in Mansion Valley with premium finishes.',
    bedrooms: 6,
    bathrooms: 5,
    sqft: '5,000',
    location: 'Mansion Valley, Harare',
    features: ['Pool', 'Home Theater', 'Wine Cellar', 'Garden', 'Smart Home', 'Staff Quarters']
  },
  { 
    id: 20, 
    category: 'Residential', 
    project: 'Flat Garden', 
    title: 'Flat Garden Residence', 
    price: '$340,000', 
    img: FlatGardenImg,
    description: 'Charming residential flat with access to beautiful garden areas.',
    bedrooms: 3,
    bathrooms: 2,
    sqft: '1,900',
    location: 'Flat Garden, Harare',
    features: ['Garden Access', 'Parking', 'Security', 'Balcony', 'Pet Friendly']
  },
  // Luxury Properties
  { 
    id: 21, 
    category: 'Luxury', 
    project: 'Prestige Heights', 
    title: 'Ultra Luxury Residence', 
    price: '$2,500,000', 
    img: LuxuryImg,
    description: 'Ultimate luxury living with breathtaking views, featuring the finest materials and world-class amenities.',
    bedrooms: 8,
    bathrooms: 7,
    sqft: '12,000',
    location: 'Prestige Heights, Harare',
    features: ['Helipad', 'Infinity Pool', 'Wine Cellar', 'Home Theater', 'Smart Home', 'Staff Quarters', 'Tennis Court']
  },
  { 
    id: 22, 
    category: 'Luxury', 
    project: 'Royal Estate', 
    title: 'Royal Luxury Mansion', 
    price: '$3,200,000', 
    img: LuxuryVillaImg,
    description: 'Exquisite royal estate offering unparalleled luxury with panoramic views and exclusive amenities.',
    bedrooms: 10,
    bathrooms: 8,
    sqft: '15,000',
    location: 'Royal Estate, Harare',
    features: ['Private Lake', 'Helipad', 'Golf Course', 'Wine Room', 'Outdoor Kitchen', 'Guest House', 'Security']
  },
  { 
    id: 23, 
    category: 'Luxury', 
    project: 'Emerald Gardens', 
    title: 'Emerald Luxury Villa', 
    price: '$1,800,000', 
    img: LuxuryImg,
    description: 'Stunning luxury villa surrounded by lush emerald gardens with premium finishes throughout.',
    bedrooms: 6,
    bathrooms: 5,
    sqft: '7,500',
    location: 'Emerald Gardens, Harare',
    features: ['Private Garden', 'Swimming Pool', 'Home Theater', 'Wine Cellar', 'Smart Home', 'Garage']
  },
  { 
    id: 24, 
    category: 'Luxury', 
    project: 'Diamond Penthouse', 
    title: 'Diamond Tower Penthouse', 
    price: '$4,500,000', 
    img: LuxuryVillaImg,
    description: 'The pinnacle of urban luxury - a stunning penthouse with 360-degree views and exclusive amenities.',
    bedrooms: 5,
    bathrooms: 6,
    sqft: '8,500',
    location: 'Diamond Tower, Harare',
    features: ['360 Views', 'Private Elevator', 'Rooftop Terrace', 'Concierge', 'Wine Storage', 'Smart Home']
  },
  { 
    id: 25, 
    category: 'Luxury', 
    project: 'Golden Mile', 
    title: 'Golden Mile Estate', 
    price: '$2,800,000', 
    img: LuxuryImg,
    description: 'Prestigious estate on the golden mile with premium architecture and world-class facilities.',
    bedrooms: 7,
    bathrooms: 6,
    sqft: '10,000',
    location: 'Golden Mile, Harare',
    features: ['Golf Course View', 'Pool', 'Tennis Court', 'Wine Cellar', 'Home Theater', 'Staff Quarters']
  },
  // Add more properties here
];

const PropertyCatalogue = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showContact, setShowContact] = useState(false);
  const categories = ['All', 'Apartment', 'Villa', 'Residential', 'Luxury'];

  // Agent contact details
  const agentContact = {
    name: 'Avici Sales Team',
    phone: '+263 867 7010170',
    email: 'sales@avici.com',
    office: 'Avici Properties, Harare'
  };

  const filteredItems = filter === 'All' 
    ? propertyData 
    : propertyData.filter(item => item.category === filter);

  return (
    <section className="catalogue-section">
      <div className="catalogue-header">
        <h2 className="display-title">Our Property <span className="accent">Catalogue</span></h2>
        
        {/* macOS Style Filter Segmented Control */}
        <div className="filter-segment">
          {categories.map(cat => (
            <button 
              key={cat}
              className={filter === cat ? 'active' : ''}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="property-grid">
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="catalogue-card"
            >
              <div className="card-media">
                <img src={item.img} alt={item.title} />
                <div className="project-badge">{item.project}</div>
              </div>
              <div className="card-info">
                <span className="cat-tag">{item.category}</span>
                <h4>{item.title}</h4>
                <div className="card-footer">
                  <span className="price">{item.price}</span>
                  <button className="view-btn" onClick={() => setSelectedProperty(item)}>View Details</button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Property Details Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div 
            className="property-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProperty(null)}
          >
            <motion.div 
              className="property-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedProperty(null)}>×</button>
              <div className="modal-content">
                <div className="modal-image">
                  <img src={selectedProperty.img} alt={selectedProperty.title} />
                  <div className="modal-badge">{selectedProperty.project}</div>
                </div>
                <div className="modal-details">
                  <span className="modal-category">{selectedProperty.category}</span>
                  <h2>{selectedProperty.title}</h2>
                  <p className="modal-location">📍 {selectedProperty.location}</p>
                  <p className="modal-description">{selectedProperty.description}</p>
                  
                  <div className="modal-stats">
                    <div className="stat-item">
                      <span className="stat-value">{selectedProperty.bedrooms}</span>
                      <span className="stat-label">Bedrooms</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-value">{selectedProperty.bathrooms}</span>
                      <span className="stat-label">Bathrooms</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-value">{selectedProperty.sqft}</span>
                      <span className="stat-label">Sq Ft</span>
                    </div>
                  </div>

                  <div className="modal-features">
                    <h4>Features</h4>
                    <div className="features-list">
                      {selectedProperty.features.map((feature, index) => (
                        <span key={index} className="feature-tag">{feature}</span>
                      ))}
                    </div>
                  </div>

                  <div className="modal-footer">
                    <span className="modal-price">{selectedProperty.price}</span>
                    <button className="modal-cta" onClick={() => setShowContact(true)}>Contact Agent</button>
                  </div>

                  {/* Contact Agent Details Panel */}
                  <AnimatePresence>
                    {showContact && (
                      <motion.div 
                        className="contact-details-panel"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="contact-header">
                          <h4>Contact Agent</h4>
                          <button className="contact-close" onClick={() => setShowContact(false)}>×</button>
                        </div>
                        <div className="contact-info">
                          <div className="contact-item">
                            <span className="contact-label">Name:</span>
                            <span className="contact-value">{agentContact.name}</span>
                          </div>
                          <div className="contact-item">
                            <span className="contact-label">Phone:</span>
                            <a href={`tel:${agentContact.phone}`} className="contact-value contact-link">{agentContact.phone}</a>
                          </div>
                          <div className="contact-item">
                            <span className="contact-label">Email:</span>
                            <a href={`mailto:${agentContact.email}`} className="contact-value contact-link">{agentContact.email}</a>
                          </div>
                          <div className="contact-item">
                            <span className="contact-label">Office:</span>
                            <span className="contact-value">{agentContact.office}</span>
                          </div>
                        </div>
                        <button className="contact-cta">Get in Touch</button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PropertyCatalogue;
