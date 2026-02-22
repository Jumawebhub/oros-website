
import React, { useState } from 'react';
import { PackageIcon, ClockIcon, DollarSignIcon, MessageCircle, Upload } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import OrderManagement from '../../components/provider/OrderManagement';
import DocumentUpload from '../../components/shared/DocumentUpload';
import MonitoredChat from '../../components/shared/MonitoredChat';
import { aiService } from '../../services/aiService';
import { useToast } from '../../hooks/use-toast';

const ProviderDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'orders' | 'documents' | 'chat'>('orders');
  const [chatOpen, setChatOpen] = useState(false);
  const [documents, setDocuments] = useState([]);

  const todayStats = {
    earnings: 1250,
    activeOrders: 3,
    completedOrders: 8,
    avgRating: 4.9
  };

  const handleNotifyRider = async (orderDetails: any) => {
    try {
      const notification = await aiService.findNearestRiders(
        { lat: -1.2921, lng: 36.8219 }, // Provider location
        orderDetails
      );
      
      toast({
        title: "Rider Notified",
        description: "AI has automatically notified the nearest available riders about this pickup.",
      });
      
      // Simulate notification sent
      console.log('AI Notification:', notification);
    } catch (error) {
      toast({
        title: "Notification Failed",
        description: "Could not notify riders. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm border-b dark:bg-gray-800 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:h-16 gap-3 sm:gap-0">
            <div>
              <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                Provider Dashboard
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Welcome, {user?.name}</p>
            </div>
            <div className="flex items-center space-x-4 w-full sm:w-auto">
              <Button
                variant="outline"
                onClick={() => setChatOpen(true)}
                className="flex-1 sm:flex-none"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Customer Chat
              </Button>
              <Button 
                variant="outline" 
                onClick={logout}
                className="flex-1 sm:flex-none"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <DollarSignIcon className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Today's Earnings</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200">{todayStats.earnings} KES</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <ClockIcon className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Active Orders</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200">{todayStats.activeOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <PackageIcon className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Completed Today</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200">{todayStats.completedOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="flex text-yellow-400">
                {'★'.repeat(Math.floor(todayStats.avgRating))}
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Average Rating</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200">{todayStats.avgRating}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'orders', label: 'Order Management', icon: PackageIcon },
                { id: 'documents', label: 'Document Verification', icon: Upload },
                { id: 'chat', label: 'Customer Communication', icon: MessageCircle }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600 dark:text-orange-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-4 md:p-6">
            {activeTab === 'orders' && (
              <OrderManagement onNotifyRider={handleNotifyRider} />
            )}
            {activeTab === 'documents' && (
              <DocumentUpload
                userType="provider"
                onUploadComplete={setDocuments}
              />
            )}
            {activeTab === 'chat' && (
              <div className="h-96">
                <MonitoredChat
                  orderId="ORD001"
                  currentUser={{
                    id: 'provider1',
                    name: 'Clean Pro Services',
                    type: 'provider'
                  }}
                  otherParticipant={{
                    id: 'customer1',
                    name: 'John Doe',
                    type: 'customer'
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-2xl h-96 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold">Customer Communication</h3>
              <Button variant="ghost" size="sm" onClick={() => setChatOpen(false)}>
                ×
              </Button>
            </div>
            <div className="flex-1">
              <MonitoredChat
                orderId="ORD001"
                currentUser={{
                  id: 'provider1',
                  name: 'Clean Pro Services',
                  type: 'provider'
                }}
                otherParticipant={{
                  id: 'customer1',
                  name: 'John Doe',
                  type: 'customer'
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProviderDashboard;
