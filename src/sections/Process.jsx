import React from 'react';
import { motion } from 'framer-motion';
import './Process.css';
import SectionHeading from '../components/SectionHeading';

const steps = [
  { title: 'Source Products', desc: 'Find reliable suppliers in China.' },
  { title: 'Supplier Payment', desc: 'Secure RMB payments.' },
  { title: 'Warehouse Collection', desc: 'Goods arrive at Guangzhou hub.' },
  { title: 'Packing', desc: 'Inspection and secure packing.' },
  { title: 'Air or Sea Shipping', desc: 'Dispatch to Rwanda.' },
  { title: 'Arrival in Kigali', desc: 'Customs clearance.' },
  { title: 'Customer Receives Cargo', desc: 'Final delivery.' }
];

const Process = () => {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <SectionHeading 
          title="How It Works" 
          subtitle="Our Shipping Process" 
          centered={true}
        />
        
        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          <div className="timeline-steps">
            {steps.map((step, index) => (
              <motion.div 
                key={index} 
                className="timeline-step"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="step-number">{index + 1}</div>
                <div className="step-content">
                  <h4 className="step-title">{step.title}</h4>
                  <p className="step-desc">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
