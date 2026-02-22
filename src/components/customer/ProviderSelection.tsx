
import React, { useState } from 'react';
import { MapPinIcon, ClockIcon, Star, TruckIcon } from 'lucide-react';
import { Button } from '../ui/button';

interface Provider {
  id: string;
  name: string;
  distance: string;
  rating: number;
  estimatedTime: string;
  available: boolean;
}

interface ProviderSelectionProps {
  onProviderSelect: (providerId: string) => void;
}

const ProviderSelection: React.FC<ProviderSelectionProps> = ({ onProviderSelect }) => {
  const [selectedProvider, setSelectedProvider] = useState<string>('');
  
  const providers: Provider[] = [
    {
      id: '1',
      name: 'CleanMax Laundry',
      distance: '1.2 km',
      rating: 4.8,
      estimatedTime: '24 hours',
      available: true
    },
    {
      id: '2',
      name: 'Fresh & Clean',
      distance: '2.1 km',
      rating: 4.6,
      estimatedTime: '48 hours',
      available: true
    },
    {
      id: '3',
      name: 'SparkleWash',
      distance: '3.5 km',
      rating: 4.9,
      estimatedTime: '36 hours',
      available: false
    }
  ];

  const handleProviderSelect = (providerId: string) => {
    setSelectedProvider(providerId);
    onProviderSelect(providerId);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Choose Laundry Provider</h3>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleProviderSelect('auto')}
        >
          <TruckIcon className="h-4 w-4 mr-2" />
          Auto-Assign Fastest
        </Button>
      </div>

      <div className="space-y-3">
        {providers.map((provider) => (
          <div
            key={provider.id}
            className={`border rounded-lg p-4 cursor-pointer transition-all ${
              selectedProvider === provider.id
                ? 'border-emerald-500 bg-emerald-50'
                : provider.available
                ? 'border-gray-200 hover:border-gray-300'
                : 'border-gray-100 bg-gray-50 cursor-not-allowed'
            }`}
            onClick={() => provider.available && handleProviderSelect(provider.id)}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className={`font-medium ${provider.available ? 'text-gray-800' : 'text-gray-500'}`}>
                    {provider.name}
                  </h4>
                  {!provider.available && (
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                      Unavailable
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPinIcon className="h-4 w-4 mr-1" />
                    {provider.distance} away
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 mr-1 text-yellow-400 fill-current" />
                    {provider.rating}/5
                  </div>
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {provider.estimatedTime}
                  </div>
                </div>
              </div>
              
              {selectedProvider === provider.id && (
                <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedProvider && selectedProvider !== 'auto' && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <p className="text-sm text-emerald-700">
            <strong>{providers.find(p => p.id === selectedProvider)?.name}</strong> selected.
            Estimated completion: {providers.find(p => p.id === selectedProvider)?.estimatedTime}
          </p>
        </div>
      )}

      {selectedProvider === 'auto' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-700">
            <strong>Auto-assignment enabled.</strong> We'll assign the fastest available provider for you.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProviderSelection;
