
import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Clock, Package, User, MapPin, Bot } from 'lucide-react';

interface ProviderOrder {
  id: string;
  customer: string;
  service: string;
  status: 'new' | 'accepted' | 'in-progress' | 'ready' | 'completed';
  items: string[];
  estimatedCompletion: string;
  amount: number;
  pickupAddress: string;
  deliveryAddress: string;
}

interface OrderManagementProps {
  onNotifyRider?: (orderDetails: any) => void;
}

const OrderManagement: React.FC<OrderManagementProps> = ({ onNotifyRider }) => {
  const [orders, setOrders] = useState<ProviderOrder[]>([
    {
      id: 'ORD001',
      customer: 'John Doe',
      service: 'Carpet Cleaning',
      status: 'new',
      items: ['Large carpet', 'Small rug'],
      estimatedCompletion: '2 hours',
      amount: 300,
      pickupAddress: 'Westlands, Nairobi',
      deliveryAddress: 'Karen, Nairobi'
    },
    {
      id: 'ORD002',
      customer: 'Jane Smith',
      service: 'Duvet Cleaning',
      status: 'in-progress',
      items: ['Queen size duvet', '2 pillows'],
      estimatedCompletion: '1 hour',
      amount: 300,
      pickupAddress: 'Kilimani, Nairobi',
      deliveryAddress: 'Kileleshwa, Nairobi'
    }
  ]);

  const updateOrderStatus = (orderId: string, newStatus: ProviderOrder['status']) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'accepted': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'in-progress': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'ready': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'completed': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case 'new': return 'accepted';
      case 'accepted': return 'in-progress';
      case 'in-progress': return 'ready';
      case 'ready': return 'completed';
      default: return null;
    }
  };

  const getStatusAction = (currentStatus: string) => {
    switch (currentStatus) {
      case 'new': return 'Accept Order';
      case 'accepted': return 'Start Processing';
      case 'in-progress': return 'Mark Ready';
      case 'ready': return 'Mark Completed';
      default: return null;
    }
  };

  const handleNotifyRider = (order: ProviderOrder) => {
    if (onNotifyRider) {
      onNotifyRider({
        orderId: order.id,
        customerName: order.customer,
        service: order.service,
        pickupAddress: order.pickupAddress,
        deliveryAddress: order.deliveryAddress,
        amount: order.amount,
        items: order.items
      });
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Order Management</h3>
      
      <div className="grid gap-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-semibold text-gray-800 dark:text-gray-200">{order.service}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Order #{order.id}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800 dark:text-gray-200">{order.amount} KES</p>
                <Badge className={getStatusColor(order.status)}>
                  {order.status.replace('-', ' ').toUpperCase()}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Customer: {order.customer}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Package className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Items: {order.items.join(', ')}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Est. Completion: {order.estimatedCompletion}
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Pickup: {order.pickupAddress}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Delivery: {order.deliveryAddress}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {getNextStatus(order.status) && (
                <Button
                  size="sm"
                  onClick={() => updateOrderStatus(order.id, getNextStatus(order.status) as any)}
                  className="bg-emerald-500 hover:bg-emerald-600"
                >
                  {getStatusAction(order.status)}
                </Button>
              )}
              
              {order.status === 'ready' && (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleNotifyRider(order)}
                  className="border-orange-300 dark:border-orange-600"
                >
                  <Bot className="h-4 w-4 mr-2" />
                  AI Notify Rider
                </Button>
              )}
              
              <Button size="sm" variant="outline">
                Contact Customer
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderManagement;
