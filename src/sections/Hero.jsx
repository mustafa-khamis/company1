import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, PackageSearch } from 'lucide-react';
import './Hero.css';
import Button from '../components/Button';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-pattern"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-badge">China to Rwanda Logistics</span>
            <h1 className="hero-title">
              Reliable Shipping From <span>China to Rwanda</span>
            </h1>
            <p className="hero-text">
              Fast, secure, and affordable logistics solutions for businesses importing goods from China to Kigali. We simplify sourcing, supplier payments, shipping, and final delivery.
            </p>
            
            <div className="hero-actions">
              <Button variant="primary" icon={ArrowRight}>
                Get a Shipping Quote
              </Button>
              <Button variant="secondary" icon={PackageSearch}>
                Explore Services
              </Button>
            </div>
            
            <div className="hero-features">
              <div className="feature-item">
                <CheckCircle size={18} className="feature-icon" />
                <span>Air Freight</span>
              </div>
              <div className="feature-item">
                <CheckCircle size={18} className="feature-icon" />
                <span>Sea Freight</span>
              </div>
              <div className="feature-item">
                <CheckCircle size={18} className="feature-icon" />
                <span>Safe Delivery</span>
              </div>
              <div className="feature-item">
                <CheckCircle size={18} className="feature-icon" />
                <span>Fast Customs</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="hero-visual">
          <motion.div 
            className="visual-composition"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1534430480872-3498384e54f1?q=80&w=2070&auto=format&fit=crop" 
              alt="Logistics and shipping containers" 
              className="visual-img-main"
            />
            
            <motion.div 
              className="floating-card card-1"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <div className="card-icon blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="card-text">
                <strong>Guangzhou</strong>
                <span>Departure Hub</span>
              </div>
            </motion.div>
            
            <motion.div 
              className="floating-card card-2"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div className="card-icon orange">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63592 3.63592C7.32363 1.94797 9.61305 1 12 1C14.3869 1 16.6764 1.94797 18.3641 3.63592C20.052 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="card-text">
                <strong>Kigali</strong>
                <span>Final Destination</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
