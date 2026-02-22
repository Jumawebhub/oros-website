
import React from 'react';
import { ArrowRightIcon, SparklesIcon, TruckIcon, ClockIcon } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-700 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <div className="flex items-center space-x-2 mb-6">
              <SparklesIcon className="h-8 w-8 text-yellow-300" />
              <span className="bg-yellow-300 text-emerald-800 px-3 py-1 rounded-full text-sm font-bold">
                #1 Laundry Service in Kenya
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Clean Clothes,
              <span className="text-yellow-300"> Delivered</span>
            </h1>
            
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              Professional laundry services at your doorstep. From dry cleaning to carpet care, 
              we make it simple with standardized pricing across Kenya.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg">
                <span>Order Now</span>
                <ArrowRightIcon className="h-5 w-5" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-emerald-600 transition-all duration-300">
                Learn More
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-yellow-300">24h</div>
                <div className="text-emerald-100 text-sm">Delivery Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-300">300+</div>
                <div className="text-emerald-100 text-sm">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-300">5★</div>
                <div className="text-emerald-100 text-sm">Average Rating</div>
              </div>
            </div>
          </div>
          
          {/* Visual */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <SparklesIcon className="h-6 w-6 text-emerald-600" />
                    <span className="font-semibold text-gray-800">Carpet Cleaning</span>
                  </div>
                  <span className="text-xl font-bold text-emerald-600">300 KES</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <TruckIcon className="h-6 w-6 text-blue-600" />
                    <span className="font-semibold text-gray-800">Free Pickup & Delivery</span>
                  </div>
                  <span className="text-sm text-blue-600 font-medium">Included</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <ClockIcon className="h-6 w-6 text-yellow-600" />
                    <span className="font-semibold text-gray-800">24-Hour Service</span>
                  </div>
                  <span className="text-sm text-yellow-600 font-medium">Guaranteed</span>
                </div>
              </div>
              
              <button className="w-full mt-6 bg-emerald-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-600 transition-colors">
                Start Your Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
