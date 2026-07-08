import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import './About.css';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const About = () => {
  const highlights = [
    "Professional logistics",
    "Reliable network",
    "Competitive pricing",
    "Safe transportation",
    "Modern warehouse",
    "Supplier coordination"
  ];

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div 
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop" 
              alt="Modern logistics warehouse" 
              className="about-image"
            />
            <div className="about-experience-badge">
              <span className="years">10+</span>
              <span className="text">Years of<br/>Experience</span>
            </div>
          </motion.div>
          
          <div className="about-content">
            <SectionHeading 
              title="Your Trusted Partner for China-Rwanda Logistics" 
              subtitle="About AIR-SEA EXPRESS" 
            />
            
            <motion.p 
              className="about-description text-muted"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              AIR-SEA EXPRESS helps businesses import goods from China efficiently. We provide end-to-end logistics solutions, ensuring your cargo reaches Kigali safely and on time. Our comprehensive services eliminate the complexity of international trade.
            </motion.p>
            
            <motion.ul 
              className="about-highlights"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {highlights.map((item, index) => (
                <li key={index} className="highlight-item">
                  <div className="highlight-icon">
                    <Check size={16} />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-4"
            >
              <Button variant="primary">Read More About Us</Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
