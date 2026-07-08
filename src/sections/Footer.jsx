import React from 'react';
import { Ship } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <Ship className="footer-logo-icon" size={28} />
            <div className="footer-logo-text">
              <span className="footer-title">AIR-SEA EXPRESS</span>
              <span className="footer-subtitle">广州中国</span>
            </div>
          </div>
          <p className="footer-desc">
            Your reliable logistics partner for importing goods from China to Rwanda. Fast, secure, and affordable.
          </p>
        </div>
        
        <div className="footer-links-group">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#process">How It Works</a></li>
            <li><a href="#why-us">Why Choose Us</a></li>
          </ul>
        </div>
        
        <div className="footer-links-group">
          <h4 className="footer-heading">Services</h4>
          <ul className="footer-links">
            <li><a href="#services">Air Freight</a></li>
            <li><a href="#services">Sea Freight</a></li>
            <li><a href="#services">Sourcing & Procurement</a></li>
            <li><a href="#services">Cargo Consolidation</a></li>
          </ul>
        </div>
        
        <div className="footer-links-group">
          <h4 className="footer-heading">Support</h4>
          <ul className="footer-links">
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#contact">Get a Quote</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} AIR-SEA EXPRESS Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
