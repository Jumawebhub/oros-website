
import React, { useState } from 'react';
import { ClockIcon, MapPinIcon, PhoneIcon, PlusIcon, HistoryIcon, UserIcon, MessageCircleIcon, BellIcon } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import OrderDialog from '../../components/order/OrderDialog';
import OrderTracking from '../../components/customer/OrderTracking';
import ComplaintsRatings from '../../components/customer/ComplaintsRatings';
import UserProfile from '../../components/customer/UserProfile';
import LoyaltyProgram from '../../components/customer/LoyaltyProgram';
import ThemeToggle from '../../components/ThemeToggle';

const CustomerDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');

  const recentOrders = [
    {
      id: 'ORD001',
      service: 'Carpet Cleaning',
      status: 'in-progress',
      estimatedDelivery: 'Tomorrow, 6:00 PM',
      amount: 300,
      provider: 'CleanMax Laundry',
      rider: 'John Doe'
    },
    {
      id: 'ORD002',
      service: 'Duvet Cleaning',
      status: 'completed',
      estimatedDelivery: 'Delivered',
      amount: 300,
      provider: 'Fresh & Clean',
      rider: 'Jane Smith'
    }
  ];

  const promotions = [
    {
      title: '20% off first duvet cleaning!',
      description: 'New customers only',
      code: 'FIRST20'
    },
    {
      title: 'Free pickup on orders above 500 KES',
      description: 'This weekend only',
      code: 'WEEKEND'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.name}! 👋</h2>
              <p className="opacity-90">Ready to get your laundry done? We're here to help!</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <OrderDialog />
              
              <button 
                onClick={() => setActiveTab('track')}
                className="h-24 bg-blue-500 hover:bg-blue-600 text-white rounded-xl flex flex-col items-center justify-center space-y-2"
              >
                <ClockIcon className="h-6 w-6" />
                <span>Track Order</span>
              </button>

              <button 
                onClick={() => setActiveTab('complaints')}
                className="h-24 bg-orange-500 hover:bg-orange-600 text-white rounded-xl flex flex-col items-center justify-center space-y-2"
              >
                <MessageCircleIcon className="h-6 w-6" />
                <span>Support</span>
              </button>

              <div className="h-24 bg-purple-500 text-white rounded-xl flex flex-col items-center justify-center space-y-2">
                <PhoneIcon className="h-6 w-6" />
                <span>24/7 Help</span>
              </div>
            </div>

            {/* Promotions */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <BellIcon className="h-5 w-5 text-emerald-500 mr-2" />
                Current Promotions
              </h3>
              <div className="grid gap-4">
                {promotions.map((promo, index) => (
                  <div key={index} className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                    <h4 className="font-medium text-emerald-800">{promo.title}</h4>
                    <p className="text-sm text-emerald-600">{promo.description}</p>
                    <code className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded mt-2 inline-block">
                      {promo.code}
                    </code>
                  </div>
                ))}
              </div>
            </div>

            {/* Loyalty Program */}
            <LoyaltyProgram />

            {/* Recent Orders Summary */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Recent Activity</h3>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setActiveTab('history')}
                >
                  View All
                </Button>
              </div>
              <div className="space-y-3">
                {recentOrders.slice(0, 2).map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{order.service}</p>
                      <p className="text-xs text-gray-600">#{order.id} • {order.provider}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      order.status === 'completed' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'track':
        return (
          <OrderTracking 
            orderId="ORD001"
            status="in-progress"
            riderDetails={{
              name: "John Doe",
              phone: "+254700123456",
              location: { lat: -1.2921, lng: 36.8219 }
            }}
            estimatedDelivery="Tomorrow, 6:00 PM"
          />
        );

      case 'history':
        return (
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Order History</h2>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Search orders..."
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>All Services</option>
                    <option>Carpet Cleaning</option>
                    <option>Duvet Cleaning</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="divide-y">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h3 className="font-medium">{order.service}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          order.status === 'completed' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>Order #{order.id}</p>
                        <p>Provider: {order.provider}</p>
                        <p>Rider: {order.rider}</p>
                        <p>{order.estimatedDelivery}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{order.amount} KES</p>
                      <div className="flex space-x-2 mt-2">
                        <Button size="sm" variant="outline">Reorder</Button>
                        {order.status === 'completed' && (
                          <Button size="sm" variant="outline">Rate</Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'profile':
        return <UserProfile />;

      case 'complaints':
        return <ComplaintsRatings />;

      default:
        return <div>Tab content not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-200">CleanKenya</h1>
              <span className="text-sm text-gray-600 dark:text-gray-400">Customer Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Button variant="ghost" size="sm">
                <BellIcon className="h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-white dark:bg-gray-800 rounded-lg p-1 shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          {[
            { id: 'home', label: 'Home', icon: <MapPinIcon className="h-4 w-4" /> },
            { id: 'track', label: 'Track', icon: <ClockIcon className="h-4 w-4" /> },
            { id: 'history', label: 'History', icon: <HistoryIcon className="h-4 w-4" /> },
            { id: 'profile', label: 'Profile', icon: <UserIcon className="h-4 w-4" /> },
            { id: 'complaints', label: 'Support', icon: <MessageCircleIcon className="h-4 w-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-emerald-500 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {tab.icon}
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default CustomerDashboard;
