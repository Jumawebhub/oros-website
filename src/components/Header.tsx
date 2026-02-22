
import React from 'react';
import { MapPinIcon, UserIcon, BellIcon } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 dark:bg-gray-800 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-orange-500 p-2 rounded-xl">
              <span className="text-xl font-bold text-white">O</span>
            </div>
            <span className="ml-2 text-xl font-bold text-gray-800 dark:text-gray-100">Oros</span>
          </div>
          
          {/* Location */}
          <div className="hidden md:flex items-center space-x-2 bg-gray-50 dark:bg-gray-700 px-4 py-2 rounded-full">
            <MapPinIcon className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Nairobi, Kenya</span>
          </div>
          
          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-400">
              <BellIcon className="h-5 w-5" />
            </button>
            <button className="flex items-center space-x-2 bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors">
              <UserIcon className="h-4 w-4" />
              <span className="text-sm font-medium hidden sm:inline">Sign In</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
