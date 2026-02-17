import React from 'react';
import { motion } from 'framer-motion';
import './MediaSection.css';

const news = [
  { date: '26 Feb, 2025', title: 'Our Billion Bricks Vision', img: '/assets/LuxuryVilla.jpeg' },
  { date: '31 Oct, 2023', title: 'Zimbabwes Real Estate Dynamo', img: '/assets/BusinessHub.jpeg' },
  { date: '31 Oct, 2023', title: 'Invest In Property', img: '/assets/ModernApartment.jpeg' }
];

const MediaSection = () => {
  return (
    <section className="media-section">
      <h2 className="media-header">AviciProp: In The Media</h2>
      <div className="media-grid">
        {news.map((item, i) => (
          <motion.div
            key={i}
            className="media-card"
            whileHover={{ y: -10, scale: 1.02 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="media-img-box">
              <img src={item.img} alt={item.title} />
            </div>
            <div className="media-body">
              <span className="news-date">📅 {item.date}</span>
              <h3>{item.title}</h3>
              <a href="#" className="read-more">READ MORE »</a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MediaSection;
