
import React from 'react';
import { CheckCircleIcon, ClockIcon, TruckIcon, SparklesIcon } from 'lucide-react';

interface OrderStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: 'completed' | 'current' | 'pending';
  time?: string;
}

const OrderTracker: React.FC = () => {
  const steps: OrderStep[] = [
    {
      id: '1',
      title: 'Order Placed',
      description: 'Your laundry order has been confirmed',
      icon: <CheckCircleIcon className="h-5 w-5" />,
      status: 'completed',
      time: '2:30 PM'
    },
    {
      id: '2',
      title: 'Pickup Scheduled',
      description: 'Rider is on the way to collect your items',
      icon: <TruckIcon className="h-5 w-5" />,
      status: 'current',
      time: '3:00 PM'
    },
    {
      id: '3',
      title: 'At Laundry Service',
      description: 'Items being processed by our partner',
      icon: <SparklesIcon className="h-5 w-5" />,
      status: 'pending'
    },
    {
      id: '4',
      title: 'Ready for Delivery',
      description: 'Clean items ready for return',
      icon: <ClockIcon className="h-5 w-5" />,
      status: 'pending'
    }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Track Your Order</h3>
      
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-start space-x-4">
            {/* Status Icon */}
            <div className={`
              flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
              ${step.status === 'completed' 
                ? 'bg-emerald-100 text-emerald-600' 
                : step.status === 'current'
                ? 'bg-blue-100 text-blue-600 animate-pulse'
                : 'bg-gray-100 text-gray-400'
              }
            `}>
              {step.icon}
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className={`
                  text-sm font-semibold
                  ${step.status === 'completed' || step.status === 'current' 
                    ? 'text-gray-800' 
                    : 'text-gray-400'
                  }
                `}>
                  {step.title}
                </h4>
                {step.time && (
                  <span className="text-xs text-gray-500">{step.time}</span>
                )}
              </div>
              <p className={`
                text-sm mt-1
                ${step.status === 'completed' || step.status === 'current' 
                  ? 'text-gray-600' 
                  : 'text-gray-400'
                }
              `}>
                {step.description}
              </p>
            </div>
            
            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className={`
                absolute left-9 mt-10 w-0.5 h-6
                ${step.status === 'completed' 
                  ? 'bg-emerald-200' 
                  : 'bg-gray-200'
                }
              `} />
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-emerald-50 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-800">Estimated Delivery</p>
            <p className="text-lg font-bold text-emerald-600">Tomorrow, 6:00 PM</p>
          </div>
          <button className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
            Contact Rider
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderTracker;
