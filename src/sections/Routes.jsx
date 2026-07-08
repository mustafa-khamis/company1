import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Plane, Ship } from 'lucide-react';
import './Routes.css';
import SectionHeading from '../components/SectionHeading';

const Routes = () => {
  return (
    <section className="section routes-section">
      <div className="container">
        <SectionHeading 
          title="Our Main Shipping Route" 
          subtitle="Global Network" 
          centered={true}
        />
        
        <div className="route-map-container">
          <div className="route-origins">
            <motion.div 
              className="route-point"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <MapPin className="point-icon" />
              <span>Shanghai</span>
            </motion.div>
            
            <motion.div 
              className="route-point origin-main"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <MapPin className="point-icon highlight" />
              <span>Guangzhou (Hub)</span>
            </motion.div>
            
            <motion.div 
              className="route-point"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <MapPin className="point-icon" />
              <span>Hong Kong</span>
            </motion.div>
          </div>
          
          <div className="route-lines-container">
            <div className="route-line animated-line"></div>
            
            <motion.div 
              className="transport-icons"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <div className="transport-icon-wrapper">
                <Plane size={24} className="t-icon" />
                <span className="t-label">Air</span>
              </div>
              <div className="transport-icon-wrapper">
                <Ship size={24} className="t-icon" />
                <span className="t-label">Sea</span>
              </div>
            </motion.div>
          </div>
          
          <div className="route-destinations">
            <motion.div 
              className="route-point destination"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <MapPin className="point-icon destination-icon" />
              <span>Kigali, Rwanda</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Routes;
