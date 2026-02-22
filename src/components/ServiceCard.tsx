
import React from 'react';
import { ShirtIcon, Crown, Check } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  price: string;
  description: string;
  isPopular?: boolean;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ 
  icon, 
  title, 
  price, 
  description, 
  isPopular = false,
  onClick 
}) => {
  return (
    <div 
      className={`
        relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl 
        transition-all duration-300 cursor-pointer border-2 border-transparent
        hover:border-emerald-200 hover:scale-105 group
        ${isPopular ? 'ring-2 ring-emerald-400 ring-opacity-50' : ''}
      `}
      onClick={onClick}
    >
      {isPopular && (
        <div className="absolute -top-3 left-6 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Most Popular
        </div>
      )}
      
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-emerald-50 rounded-xl group-hover:bg-emerald-100 transition-colors">
          {icon}
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-emerald-600">{price}</span>
          <p className="text-sm text-gray-500">KES</p>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-emerald-600 font-medium">Select Service</span>
        <div className="w-6 h-6 border-2 border-emerald-300 rounded-full group-hover:border-emerald-500 transition-colors" />
      </div>
    </div>
  );
};

export default ServiceCard;
