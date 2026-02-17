import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import './StatsCounter.css';

const Counter = ({ from, to, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(from);
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        onUpdate: (value) => setCount(Math.floor(value)),
      });
      return () => controls.stop();
    }
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
};

const StatsCounter = () => {
  return (
    <section className="stats-section">
      <div className="stats-glass-container">
        <div className="stat-item">
          <h3><Counter from={0} to={16} suffix="+" /></h3>
          <p>Years of Excellence</p>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <h3><Counter from={0} to={5} suffix="B" /></h3>
          <p>US$ Portfolio Value</p>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <h3><Counter from={0} to={1000} suffix="+" /></h3>
          <p>Residential Units</p>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <h3><Counter from={0} to={1} suffix="" /></h3>
          <p>VFEX Listed Developer</p>
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;