import React from 'react';
import './ExploreCities.css';
import AviciLogo from '../assets/AviciLogo.png';
import TheValley from '../assets/TheValley.png';
import BradleyHeights from '../assets/BradleyHeights.png';
import Danani from '../assets/Danani.png';
import GardenFlats from '../assets/Garden Flats.jpeg';
import Mandimba from '../assets/Mandimba.png';
import ValleyHouse from '../assets/ValleyHouse.jpeg';
import BradleyHouse from '../assets/BradleyHouse.jpeg';
import DananaiHouse from '../assets/DananaiHouse.jpeg';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PropertyCatalogue from './PropertyCatalogue';
const developments = [
  { id: 1, name: 'Mandimba Park', logo:Mandimba, img: GardenFlats },
  { id: 2, name: 'The Valley Properties', logo: TheValley, img: ValleyHouse },
  { id: 3, name: 'Bradley Heights', logo: BradleyHeights, img: BradleyHouse },
  { id: 4, name: 'Dananai', logo: Danani, img: DananaiHouse },
];

const ExploreCities = () => {
  return (
    <section className="cities-section">
      <div className="section-header">
        <h2 className="cities-title">Find Your Dream Home</h2>
        <h3 className="cities-subtitle">Explore Our Cities</h3>
        <div className="title-underline"></div>
      </div>

      <div className="cities-grid">
        {developments.map((dev) => (
          <div key={dev.id} className="city-card">
            <div className="logo-area">
              <img src={dev.logo} alt={dev.name} className="dev-logo" />
            </div>
            <div className="image-wrapper">
              <img src={dev.img} alt={dev.name} className="dev-image" />
              <div className="image-overlay">
                
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="more-dev-btn">
        MORE OF OUR DEVELOPMENTS <span>
          <Link to="/catalogue" className="catalogue-link">VIEW CATALOGUE</Link>
        </span>
      </button>
    </section>
  );
};

export default ExploreCities;