import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import './Contact.css';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const Contact = () => {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading 
          title="Get in Touch" 
          subtitle="Contact Us" 
          centered={true}
        />
        
        <div className="contact-grid">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="company-details">
              <h3 className="company-name">AIR-SEA EXPRESS Ltd</h3>
              <p className="company-chinese">广州中国</p>
              
              <div className="contact-list">
                <div className="contact-item">
                  <div className="contact-icon-wrapper">
                    <MapPin size={20} />
                  </div>
                  <div className="contact-text">
                    <strong>Location</strong>
                    <p>Guangzhou, China</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon-wrapper">
                    <Globe size={20} />
                  </div>
                  <div className="contact-text">
                    <strong>Business Route</strong>
                    <p>China &rarr; Rwanda</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon-wrapper">
                    <Mail size={20} />
                  </div>
                  <div className="contact-text">
                    <strong>Email</strong>
                    <p>contact@airseaexpress.com</p>
                  </div>
                </div>
              </div>
              
              <div className="contact-actions mt-4">
                <Button variant="primary" icon={Phone}>
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="contact-form-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <h3 className="form-title">Send us a message</h3>
              
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" placeholder="+250 788 000 000" />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" rows="4" placeholder="Tell us about your shipping needs..."></textarea>
              </div>
              
              <Button variant="primary" className="submit-btn" type="button">
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
