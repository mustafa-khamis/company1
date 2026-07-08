import React from 'react';
import { motion } from 'framer-motion';
import './Stats.css';

const statsData = [
  { value: '500+', label: 'Successful Shipments' },
  { value: '98%', label: 'On-Time Delivery' },
  { value: '24/7', label: 'Customer Support' },
  { value: '100%', label: 'Secure Handling' },
];

const Stats = () => {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {statsData.map((stat, index) => (
            <motion.div 
              key={index}
              className="stat-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
