import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AviciPropsImg from '../assets/AviciProps.jpeg';
import './WhoWeAre.css';

const WhoWeAre = () => {
  const { scrollYProgress } = useScroll();
  // Image moves slightly slower for parallax effect
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section className="about-section">
      <div className="about-grid">
        <motion.div 
          className="about-text-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="about-title">Who We Are</h2>
          <p className="about-lead">
            Avici Prop  Limited is a multi-award-winning luxury properties developer 
            and has been leading the property development industry in Harare, Zimbabwe, since 2007.
          </p>
          <p className="about-body">
            We made history by becoming the first property development company to list on 
            the Victoria Falls Stock Exchange on the 29th of April 2023. 
            With over sixteen years of experience, our strategic plan to develop real estate 
            worth over US$5 billion is now in full swing.
          </p>
          <button className="mac-outline-btn">Learn More <span>→</span></button>
        </motion.div>

        <div className="about-image-container">
          <motion.img 
            style={{ y: yImage }}
            src={AviciPropsImg} 
            alt="Avici Props Team" 
            className="about-img"
          />
          {/* A subtle decorative element often used in Apple design */}
          <div className="img-backdrop-accent"></div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;