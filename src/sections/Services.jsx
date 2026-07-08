import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  CreditCard, 
  Plane, 
  Ship, 
  PackageSearch, 
  MapPin, 
  Box
} from 'lucide-react';
import './Services.css';
import SectionHeading from '../components/SectionHeading';

const services = [
  {
    icon: Search,
    title: 'Sourcing & Procurement',
    description: 'We help you find reliable suppliers and negotiate the best prices for your products in China.'
  },
  {
    icon: CreditCard,
    title: 'Supplier Payments',
    description: 'Secure and fast payment solutions to Chinese suppliers in RMB on your behalf.'
  },
  {
    icon: Plane,
    title: 'Air Freight',
    description: 'Express air shipping from China to Kigali for time-sensitive cargo. Delivery in 3-5 days.'
  },
  {
    icon: Ship,
    title: 'Sea Freight',
    description: 'Cost-effective sea freight solutions for bulk cargo and large shipments to Rwanda.'
  },
  {
    icon: PackageSearch,
    title: 'Cargo Consolidation',
    description: 'We combine multiple small shipments from different suppliers into one container to save costs.'
  },
  {
    icon: Box,
    title: 'Pick • Pack • Send',
    description: 'Complete warehouse services in Guangzhou. We pick up, inspect, pack, and ship your goods.'
  },
  {
    icon: MapPin,
    title: 'Door-to-Door Delivery',
    description: 'Hassle-free customs clearance and final delivery directly to your location in Kigali.'
  }
];

const Services = () => {
  return (
    <section className="section section-light" id="services">
      <div className="container">
        <SectionHeading 
          title="Our Premium Logistics Services" 
          subtitle="What We Offer" 
          centered={true}
        />
        
        <div className="services-grid">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div 
                key={index} 
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="service-icon-wrapper">
                  <IconComponent size={28} className="service-icon" />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-link">
                  <span>Learn more</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
