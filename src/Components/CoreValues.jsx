import React from 'react';
import { motion } from 'framer-motion';
import './CoreValues.css';

const values = [
  { title: 'INTEGRITY', text: 'Be a trusted and reputable real estate company that meets all stakeholder requirements.' },
  { title: 'INNOVATION', text: 'Redefine market trends and consider customer needs to improve quality of life.' },
  { title: 'ACCOUNTABILITY', text: 'Empower our team to deliver the best service and development investment opportunities.' },
  { title: 'EXCELLENCE', text: 'Lead the premium real estate industry while providing the best value chain propositions.' }
];

const CoreValues = () => {
  return (
    <section className="values-section">
      <div className="values-container">
        <motion.div 
          className="values-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Our Core Values</h2>
          {values.map((v, i) => (
            <motion.div 
              key={i} 
              className="value-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <h4>{v.title}</h4>
              <p>{v.text}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="values-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <img src="/assets/Homebg.jpeg" alt="Our Community" className="mac-shadow" />
        </motion.div>
      </div>
    </section>
  );
};

export default CoreValues;
