
import React, { useState } from 'react';
import { MapPinIcon, DollarSignIcon, ClockIcon, CheckCircleIcon, Star, Upload, List } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import TaskManagement from '../../components/rider/TaskManagement';
import DocumentUpload from '../../components/shared/DocumentUpload';
import { useToast } from '../../hooks/use-toast';

const RiderDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [isAvailable, setIsAvailable] = useState(true);
  const [activeTab, setActiveTab] = useState<'tasks' | 'documents'>('tasks');
  const [documents, setDocuments] = useState([]);
  const { toast } = useToast();

  const todayStats = {
    earnings: 850,
    completedTasks: 12,
    totalDistance: 45.2,
    rating: 4.8
  };

  const toggleAvailability = () => {
    setIsAvailable(!isAvailable);
    toast({
      title: isAvailable ? "Going Offline" : "You're Available",
      description: isAvailable 
        ? "You won't receive new tasks while offline" 
        : "You'll now receive task assignments",
      variant: "default"
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm border-b dark:bg-gray-800 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:h-16 gap-3 sm:gap-0">
            <div>
              <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                Rider Dashboard
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Welcome, {user?.name}</p>
            </div>
            <div className="flex items-center space-x-4 w-full sm:w-auto">
              <Button
                variant={isAvailable ? "default" : "outline"}
                onClick={toggleAvailability}
                className={`${isAvailable 
                  ? "bg-orange-500 hover:bg-orange-600 text-white" 
                  : "border-gray-300 dark:border-gray-600"} flex-1 sm:flex-none`}
              >
                {isAvailable ? "Available" : "Offline"}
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
              <DollarSignIcon className="h-8 w-8 text-orange-500" />
              <div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Today's Earnings</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200">{todayStats.earnings} KES</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <CheckCircleIcon className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Completed Tasks</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200">{todayStats.completedTasks}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <MapPinIcon className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Distance Covered</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200">{todayStats.totalDistance} km</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="flex text-yellow-400">
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-5 w-5 fill-current opacity-50" />
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Rating</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200">{todayStats.rating}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'tasks', label: 'Task Management', icon: List },
                { id: 'documents', label: 'Document Verification', icon: Upload }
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
            {activeTab === 'tasks' && <TaskManagement />}
            {activeTab === 'documents' && (
              <DocumentUpload
                userType="rider"
                onUploadComplete={setDocuments}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiderDashboard;
