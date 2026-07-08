import React from 'react';
import './SectionHeading.css';
import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, centered = false, light = false }) => {
  return (
    <motion.div 
      className={`section-heading ${centered ? 'text-center' : ''} ${light ? 'light-mode' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      {subtitle && <span className="subtitle">{subtitle}</span>}
      <h2 className="title">{title}</h2>
    </motion.div>
  );
};

export default SectionHeading;
