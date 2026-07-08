import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Zap, DollarSign, Eye, HeadphonesIcon } from 'lucide-react';
import './WhyChooseUs.css';
import SectionHeading from '../components/SectionHeading';

const reasons = [
  { icon: ShieldCheck, title: 'Safe Shipping', desc: '100% secure handling of all cargo with comprehensive insurance options.' },
  { icon: Users, title: 'Experienced Team', desc: 'Decades of combined logistics expertise between China and Africa.' },
  { icon: Zap, title: 'Fast Delivery', desc: 'Optimized routing and priority customs clearance for swift arrival.' },
  { icon: DollarSign, title: 'Competitive Pricing', desc: 'Transparent rates with no hidden fees, helping your business grow.' },
  { icon: Eye, title: 'Transparent Process', desc: 'Full visibility from supplier pickup to final delivery in Kigali.' },
  { icon: HeadphonesIcon, title: 'Customer Support', desc: '24/7 dedicated support in English and Chinese.' }
];

const WhyChooseUs = () => {
  return (
    <section className="section section-light" id="why-us">
      <div className="container">
        <SectionHeading 
          title="Why Choose AIR-SEA EXPRESS" 
          subtitle="Our Advantages" 
          centered={true}
        />
        
        <div className="why-us-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div 
                key={index}
                className="reason-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="reason-icon-container">
                  <Icon className="reason-icon" size={32} />
                </div>
                <h4 className="reason-title">{reason.title}</h4>
                <p className="reason-desc">{reason.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
