import React from 'react';
import './Button.css';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', onClick, className = '', icon: Icon, ...props }) => {
  const baseClass = `btn btn-${variant} ${className}`;
  
  return (
    <motion.button 
      className={baseClass} 
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
      {Icon && <Icon className="btn-icon" size={18} />}
    </motion.button>
  );
};

export default Button;
