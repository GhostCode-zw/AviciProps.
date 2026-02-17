import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import ExploreTypes from './ExploreTypes';
import ExploreCities from './ExploreCities';
import Homebg from '../assets/Homebg.jpeg';

const propertyTypes = [
  { id: 1, name: 'Commercial' },
  { id: 2, name: 'Warehouse' },
  { id: 3, name: 'Villa' },
  { id: 4, name: 'Apartment' },
  { id: 5, name: 'Homestay' },
];

const locations = [
  { id: 1, name: 'Mandimba Park' },
  { id: 2, name: 'The Valley Properties' },
  { id: 3, name: 'Bradley Heights' },
  { id: 4, name: 'Dananai' },
];

const Home = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    keyword: '',
    category: '',
    location: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    // Build query parameters
    const params = new URLSearchParams();
    if (searchData.keyword) params.append('keyword', searchData.keyword);
    if (searchData.category) params.append('category', searchData.category);
    if (searchData.location) params.append('location', searchData.location);
    
    // Navigate to properties page with search parameters
    navigate(`/properties?${params.toString()}`);
  };

  const handleTabClick = (tabName) => {
    setSearchData(prev => ({
      ...prev,
      category: tabName === 'General' ? '' : tabName
    }));
  };

  return (
    <div>
      <section className="hero-container" style={{ backgroundImage: `url(${Homebg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            Let’s Find Your <br />
            <span className="accent-text">Dream House.</span>
          </h1>

          {/* macOS Style Search Widget */}
          <div className="search-widget-glass">
            <div className="tab-group">
              <button 
                className={`tab ${searchData.category === '' ? 'active' : ''}`}
                onClick={() => handleTabClick('General')}
              >
                General
              </button>
              <button 
                className={`tab ${searchData.category === 'Villa' ? 'active' : ''}`}
                onClick={() => handleTabClick('Villa')}
              >
                Villa
              </button>
              <button 
                className={`tab ${searchData.category === 'Apartment' ? 'active' : ''}`}
                onClick={() => handleTabClick('Apartment')}
              >
                Apartment
              </button>
            </div>

            <div className="search-controls">
              <div className="input-group">
                <label>Keyword</label>
                <input 
                  type="text" 
                  name="keyword"
                  placeholder="Looking For?" 
                  value={searchData.keyword}
                  onChange={handleInputChange}
                />
              </div>
              <div className="divider"></div>
              <div className="input-group">
                <label>Category</label>
                <select 
                  name="category"
                  value={searchData.category}
                  onChange={handleInputChange}
                >
                  <option value="">Select Category</option>
                  {propertyTypes.map(type => (
                    <option key={type.id} value={type.name}>{type.name}</option>
                  ))}
                </select>
              </div>
              <div className="divider"></div>
              <div className="input-group">
                <label>Location</label>
                <select 
                  name="location"
                  value={searchData.location}
                  onChange={handleInputChange}
                >
                  <option value="">Location</option>
                  {locations.map(loc => (
                    <option key={loc.id} value={loc.name}>{loc.name}</option>
                  ))}
                </select>
              </div>
              <button className="search-btn" onClick={handleSearch}>
                <span className="search-icon">🔍</span> Search
              </button>
            </div>
          </div>


          <div className="play-trigger">
            <div className="play-button">
              <div className="play-triangle"></div>
            </div>
            <p className="play-text">PLAY INTRO VIDEO</p>
          </div>
        </div>
      </section>
      <footer>
        <ExploreTypes />
      </footer>
      <section>
        <ExploreCities />
      </section>
    </div>
  );
};

export default Home;
