
import React from 'react';
import { SparklesIcon, TruckIcon, ClockIcon } from 'lucide-react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ServiceSelection from '../components/ServiceSelection';
import OrderTracker from '../components/OrderTracker';

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <ServiceSelection />
      
      {/* Order Tracking Demo Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Track Your Order in Real-Time
            </h2>
            <p className="text-xl text-gray-600">
              Stay updated with every step of your laundry journey
            </p>
          </div>
          
          <div className="max-w-md mx-auto">
            <OrderTracker />
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Why Choose CleanKenya?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <SparklesIcon className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">Professional cleaning with 100% satisfaction guarantee</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TruckIcon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Free Pickup & Delivery</h3>
              <p className="text-gray-600">Convenient door-to-door service across Kenya</p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ClockIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">24-Hour Turnaround</h3>
              <p className="text-gray-600">Fast and reliable service for your busy lifestyle</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
