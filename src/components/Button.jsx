import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  to, 
  onClick, 
  className = '',
  ...props 
}) => {
  const baseClasses = 'font-medium rounded-lg transition-all duration-200 inline-block text-center';
  
  const variants = {
    primary: 'bg-primary-400 hover:bg-primary-500 text-white shadow-md hover:shadow-lg',
    secondary: 'bg-white border-2 border-primary-400 text-primary-400 hover:bg-primary-50',
    outline: 'border-2 border-gray-300 text-gray-700 hover:border-primary-400 hover:text-primary-400',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;
  
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  
  return (
    <button onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
