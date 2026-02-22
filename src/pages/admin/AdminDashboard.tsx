
import React from 'react';
import { UsersIcon, DollarSignIcon, ClockIcon, AlertTriangleIcon } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import UserManagement from '../../components/admin/UserManagement';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();

  const platformStats = {
    totalUsers: 1248,
    activeOrders: 86,
    monthlyRevenue: 45600,
    pendingClaims: 3
  };

  const recentActivity = [
    {
      id: 1,
      type: 'new_user',
      description: 'New customer registered: John Doe',
      time: '5 mins ago'
    },
    {
      id: 2,
      type: 'order_completed',
      description: 'Order #ORD123 completed successfully',
      time: '12 mins ago'
    },
    {
      id: 3,
      type: 'claim_filed',
      description: 'Lost item claim filed for Order #ORD098',
      time: '25 mins ago'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-xl font-semibold text-gray-800">
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-600">Platform Management</p>
            </div>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border">
            <div className="flex items-center space-x-3">
              <UsersIcon className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-800">{platformStats.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border">
            <div className="flex items-center space-x-3">
              <ClockIcon className="h-8 w-8 text-orange-500" />
              <div>
                <p className="text-sm text-gray-600">Active Orders</p>
                <p className="text-2xl font-bold text-gray-800">{platformStats.activeOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border">
            <div className="flex items-center space-x-3">
              <DollarSignIcon className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-gray-600">Monthly Revenue</p>
                <p className="text-2xl font-bold text-gray-800">{platformStats.monthlyRevenue.toLocaleString()} KES</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border">
            <div className="flex items-center space-x-3">
              <AlertTriangleIcon className="h-8 w-8 text-red-500" />
              <div>
                <p className="text-sm text-gray-600">Pending Claims</p>
                <p className="text-2xl font-bold text-gray-800">{platformStats.pendingClaims}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Management - Takes up 2 columns */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6">
            <UserManagement />
          </div>

          {/* Recent Activity - Takes up 1 column */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-800">Recent Activity</h2>
            </div>
            <div className="divide-y">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="p-6">
                  <p className="text-sm text-gray-800">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
