
import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '../ui/input';

interface Service {
  id: string;
  name: string;
  price: number;
  description?: string;
}

interface ServiceSearchProps {
  services: Service[];
  selectedService: string;
  onServiceSelect: (serviceId: string) => void;
}

const ServiceSearch: React.FC<ServiceSearchProps> = ({
  services,
  selectedService,
  onServiceSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = useMemo(() => {
    if (!searchTerm) return services;
    
    return services.filter(service =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (service.description?.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [services, searchTerm]);

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search services (e.g., carpet, duvet, dry cleaning...)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-10"
        />
        {searchTerm && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {searchTerm && (
        <div className="text-sm text-gray-600 dark:text-gray-300">
          {filteredServices.length} service(s) found
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredServices.map(service => (
          <div
            key={service.id}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedService === service.id
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
            onClick={() => onServiceSelect(service.id)}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{service.name}</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                {service.price} KES
              </span>
            </div>
            {service.description && (
              <p className="text-xs text-gray-500 mt-1">{service.description}</p>
            )}
          </div>
        ))}
      </div>

      {filteredServices.length === 0 && searchTerm && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p>No services found for "{searchTerm}"</p>
          <button
            onClick={clearSearch}
            className="text-emerald-600 hover:text-emerald-700 text-sm mt-2"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
};

export default ServiceSearch;
