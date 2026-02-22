
import React, { useState } from 'react';
import { ShirtIcon, Crown, Check, HomeIcon, WashingMachineIcon } from 'lucide-react';
import ServiceCard from './ServiceCard';

const ServiceSelection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      id: 'carpet-cleaning',
      icon: <HomeIcon className="h-6 w-6 text-emerald-600" />,
      title: 'Carpet Cleaning',
      price: '300',
      description: 'Deep cleaning for carpets, rugs, and upholstery with eco-friendly products.',
      isPopular: true
    },
    {
      id: 'duvet-cleaning',
      icon: <Crown className="h-6 w-6 text-blue-600" />,
      title: 'Duvet Cleaning',
      price: '300',
      description: 'Professional cleaning and sanitization for duvets, comforters, and heavy bedding.'
    },
    {
      id: 'dry-cleaning',
      icon: <ShirtIcon className="h-6 w-6 text-purple-600" />,
      title: 'Dry Cleaning',
      price: '250',
      description: 'Premium dry cleaning for delicate fabrics, suits, and formal wear.'
    },
    {
      id: 'wet-wash',
      icon: <WashingMachineIcon className="h-6 w-6 text-cyan-600" />,
      title: 'Wet Wash & Iron',
      price: '200',
      description: 'Complete wash, dry, and iron service for everyday clothing and linens.'
    },
    {
      id: 'ironing-only',
      icon: <Crown className="h-6 w-6 text-orange-600" />,
      title: 'Ironing Only',
      price: '150',
      description: 'Professional ironing and pressing for already clean garments.'
    },
    {
      id: 'whitening',
      icon: <Check className="h-6 w-6 text-yellow-600" />,
      title: 'Whitening Service',
      price: '300',
      description: 'Specialized whitening treatment for whites and light-colored fabrics.'
    }
  ];

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Choose Your Laundry Service
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Standardized pricing across Kenya. No hidden fees, no surprises. 
          Quality service guaranteed with every order.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            icon={service.icon}
            title={service.title}
            price={service.price}
            description={service.description}
            isPopular={service.isPopular}
            onClick={() => handleServiceSelect(service.id)}
          />
        ))}
      </div>
      
      {selectedService && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-emerald-800">Service Selected</h3>
              <p className="text-emerald-600">
                {services.find(s => s.id === selectedService)?.title}
              </p>
            </div>
            <button className="bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-600 transition-colors">
              Continue to Pickup Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceSelection;
