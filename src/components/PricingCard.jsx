import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import { formatPrice } from '../data/pricing';

const PricingCard = ({ plan }) => {
  const navigate = useNavigate();

  const handleSelectPlan = () => {
    navigate('/payment', { state: { selectedPlan: plan } });
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 md:p-8 flex flex-col transition-transform hover:scale-105 ${plan.recommended ? 'border-2 border-primary-400 relative' : 'border border-gray-200'}`}>
      {plan.recommended && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary-400 text-white px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
        <div className="text-4xl font-bold text-primary-400 mb-1">{plan.speed}</div>
        <p className="text-gray-500 text-sm">Maximum Speed</p>
      </div>
      
      <div className="space-y-3 mb-6 flex-grow">
        {plan.pricing.map((price, index) => (
          <div 
            key={index} 
            className={`flex justify-between items-center p-3 rounded-lg ${price.bestValue ? 'bg-primary-50 border-2 border-primary-300' : 'bg-gray-50'}`}
          >
            <span className="font-medium text-gray-700">
              {price.duration}
              {price.bestValue && (
                <span className="ml-2 text-xs bg-primary-400 text-white px-2 py-1 rounded-full">
                  Best Value
                </span>
              )}
            </span>
            <span className="font-bold text-gray-800">{formatPrice(price.price)}</span>
          </div>
        ))}
      </div>
      
      <Button 
        variant={plan.recommended ? 'primary' : 'secondary'} 
        size="lg" 
        className="w-full"
        onClick={handleSelectPlan}
      >
        Select Plan
      </Button>
    </div>
  );
};

export default PricingCard;
