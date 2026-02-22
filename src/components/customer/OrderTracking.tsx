
import React from 'react';
import { MapPinIcon, PhoneIcon, ClockIcon, CheckCircleIcon, TruckIcon, SparklesIcon } from 'lucide-react';
import { Button } from '../ui/button';
import DeliveryMap from './DeliveryMap';

interface OrderTrackingProps {
  orderId: string;
  status: string;
  riderDetails?: {
    name: string;
    phone: string;
    location: { lat: number; lng: number };
  };
  estimatedDelivery: string;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ 
  orderId, 
  status, 
  riderDetails, 
  estimatedDelivery 
}) => {
  const steps = [
    {
      id: 'placed',
      title: 'Order Placed',
      description: 'Your order has been confirmed',
      icon: <CheckCircleIcon className="h-5 w-5" />,
      status: 'completed'
    },
    {
      id: 'assigned',
      title: 'Rider Assigned',
      description: 'A rider has been assigned to your order',
      icon: <TruckIcon className="h-5 w-5" />,
      status: status === 'pending' ? 'pending' : 'completed'
    },
    {
      id: 'picked-up',
      title: 'Picked Up',
      description: 'Items collected from your location',
      icon: <MapPinIcon className="h-5 w-5" />,
      status: ['pending', 'assigned'].includes(status) ? 'pending' : status === 'picked-up' ? 'current' : 'completed'
    },
    {
      id: 'washing',
      title: 'Being Processed',
      description: 'Items are being cleaned by our partner',
      icon: <SparklesIcon className="h-5 w-5" />,
      status: ['pending', 'assigned', 'picked-up'].includes(status) ? 'pending' : status === 'in-progress' ? 'current' : 'completed'
    },
    {
      id: 'ready',
      title: 'Ready for Delivery',
      description: 'Clean items ready for return',
      icon: <ClockIcon className="h-5 w-5" />,
      status: ['completed', 'delivered'].includes(status) ? 'completed' : status === 'ready' ? 'current' : 'pending'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold">Track Order #{orderId}</h3>
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
            {status}
          </span>
        </div>

        {/* Progress Steps */}
        <div className="space-y-4 mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-start space-x-4">
              <div className={`
                flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
                ${step.status === 'completed' 
                  ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400' 
                  : step.status === 'current'
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 animate-pulse'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-400'
                }
              `}>
                {step.icon}
              </div>
              
              <div className="flex-1">
                <h4 className={`text-sm font-semibold ${
                  step.status === 'completed' || step.status === 'current' 
                    ? 'text-gray-800 dark:text-gray-200' 
                    : 'text-gray-400'
                }`}>
                  {step.title}
                </h4>
                <p className={`text-sm ${
                  step.status === 'completed' || step.status === 'current' 
                    ? 'text-gray-600 dark:text-gray-300' 
                    : 'text-gray-400'
                }`}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Rider Details */}
        {riderDetails && (
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4 mb-4">
            <h4 className="font-medium text-emerald-800 dark:text-emerald-200 mb-2">Your Rider</h4>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">{riderDetails.name}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">{riderDetails.phone}</p>
              </div>
              <Button size="sm" variant="outline" className="border-emerald-300 dark:border-emerald-600">
                <PhoneIcon className="h-4 w-4 mr-1" />
                Call
              </Button>
            </div>
          </div>
        )}

        {/* Estimated Delivery */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Estimated Delivery</p>
              <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{estimatedDelivery}</p>
            </div>
            <ClockIcon className="h-6 w-6 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Live Delivery Tracking Map */}
      {riderDetails && (status === 'picked-up' || status === 'ready') && (
        <DeliveryMap
          customerLocation={{ lat: -1.2921, lng: 36.8219 }}
          riderLocation={riderDetails.location}
          riderName={riderDetails.name}
          estimatedArrival="15 min"
        />
      )}
    </div>
  );
};

export default OrderTracking;
