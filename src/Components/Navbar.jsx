import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to toggle frosted glass intensity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav-bar ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-logo">
        <div className="logo-icon">A</div>
        <span className="brand-name">AVICI <span className="brand-sub">PROPS</span></span>
      </div>

      <ul className="nav-links">
        <li><Link to="/" className="active">Home</Link></li>
        <li><Link to="/explore-cities">Properties</Link></li>
        <li><Link to="/about">Agents</Link></li>
        <li><Link to="/gallery">Pages</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      
    </nav>
  );
};

export default Navbar;