import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './CTA.css';
import Button from '../components/Button';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-bg-overlay"></div>
      <div className="container cta-container">
        <motion.div 
          className="cta-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="cta-title">Need Reliable Shipping From China?</h2>
          <p className="cta-desc">
            Let's Handle Everything For You. Get a customized quote for your specific logistics requirements.
          </p>
          <div className="cta-actions">
            <Button variant="primary" icon={ArrowRight}>
              Contact Us Today
            </Button>
            <Button variant="outline">
              View Pricing Guide
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
