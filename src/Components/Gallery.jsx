import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Gallery.css';

const interiorImages = [
  { id: 1, src: '/src/assets/download (3).jpeg', alt: 'Modern Living Room' },
  { id: 2, src: '/src/assets/download (4).jpeg', alt: 'Luxury Kitchen' },
  { id: 3, src: '/src/assets/download (5).jpeg', alt: 'Master Bedroom' },
  { id: 4, src: '/src/assets/download (6).jpeg', alt: 'Elegant Bathroom' },
  { id: 5, src: '/src/assets/download (7).jpeg', alt: 'Open Plan Dining' },
  { id: 6, src: '/src/assets/download (8).jpeg', alt: 'Home Office' },
  { id: 7, src: '/src/assets/download (9).jpeg', alt: 'Cozy Family Room' },
  { id: 8, src: '/src/assets/download (10).jpeg', alt: 'Rooftop Terrace' },
];

const exteriorImages = [
  { id: 1, src: '/src/assets/LuxuryVilla.jpeg', alt: 'Luxury Villa' },
  { id: 2, src: '/src/assets/BradleyHouse.jpeg', alt: 'Bradley House' },
  { id: 3, src: '/src/assets/ModernApartment.jpeg', alt: 'Modern Apartment' },
  { id: 4, src: '/src/assets/DananaiHouse.jpeg', alt: 'Dananai House' },
];

const GallerySection = () => {
  const [view, setView] = useState('INTERIOR');
  
  const images = view === 'INTERIOR' ? interiorImages : exteriorImages;

  return (
    <section className="avici-gallery">
      <div className="gallery-header">
        <h2>GALLERY</h2>
        <div className="gallery-toggle">
          <button 
            className={view === 'EXTERIOR' ? 'active' : ''} 
            onClick={() => setView('EXTERIOR')}
          >
            EXTERIOR
          </button>
          <button 
            className={view === 'INTERIOR' ? 'active' : ''} 
            onClick={() => setView('INTERIOR')}
          >
            INTERIOR
          </button>
        </div>
      </div>

      <motion.div 
        layout
        className="gallery-grid"
        key={view}
      >
        {images.map((image) => (
          <motion.div 
            layout
            key={image.id}
            className="gallery-item"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <img src={image.src} alt={image.alt} />
            {view === 'INTERIOR' && (
              <div className="image-label">{image.alt}</div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default GallerySection;
