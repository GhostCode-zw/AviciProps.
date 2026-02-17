import React from 'react';
import { motion } from 'framer-motion';
import './Contacts.css';
import Navbar from './Navbar';
import Footer from './Footer';
const agents = [
  { name: 'Shantel Magodo', phone: '+263 78 276 2986', email: 'shantel@avici.com' },
  { name: 'Tendai Matava', phone: '+263 77 223 9339', email: 'tendai@avici.com' },
  { name: 'Tongai Mutopo', phone: '+263 78 170 6208', email: 'tongai@avici.com' },
  { name: 'Tatiana Sharpe', phone: '+1(213) 374 4640', email: 'tatiana@avici.com' }
];


const ContactHero = () => (
  <section className="contact-hero">
    <div className="hero-overlay">
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        Contact Us
      </motion.h1>
    </div>
  </section>
);
const SalesTeam = () => (
  <section className="sales-section">
    <div className="section-header">
      <h2 className="display-title">Our Sales Team</h2>
      <p className="accent-subtitle">Get in Touch Today to Find Your Perfect Home</p>
    </div>
    <div className="agent-grid">
      {agents.map((agent, i) => (
        <motion.div 
          className="agent-card" 
          key={i}
          whileHover={{ y: -10 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <h3>{agent.name}</h3>
          <p className="agent-contact">📞 {agent.phone}</p>
          <p className="agent-contact">✉️ {agent.email}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const ContactForm = () => (
  <section className="form-info-split">
    <div className="form-container mac-shadow">
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email" />
      <input type="text" placeholder="Phone" />
      <select>
        <option>Millennium Heights</option>
        <option>Pokugara</option>
        <option>Pomona City</option>
      </select>
      <textarea placeholder="Message"></textarea>
      <button className="avici-btn">Send <span>→</span></button>
    </div>

    <div className="contact-details">
      <h2 className="display-title">Contact Information</h2>
      <p className="lead-text">If you have any queries please fill in the form or use the details below to get in touch.</p>
      <div className="info-block">
        <strong>Address:</strong>
        <p>17B Lomagundi Road, Mt Pleasant Harare, Zimbabwe</p>
      </div>
      <div className="info-block">
        <strong>Phone:</strong>
        <p>+263 867 7010170</p>
      </div>
      <div className="info-block">
        <strong>Email:</strong>
        <p>sales@avici.com</p>
      </div>
    </div>
  </section>
);

const Contact = () => {
  return (
    <div className="contact-page">
      <ContactForm />
      <SalesTeam />
        <Footer />
    
    </div>
    
    
  );
  

};


export default Contact;
