import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { MapPin, Clock, Package, User, Navigation, Phone } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import InAppNavigation from '../map/InAppNavigation';

interface RiderTask {
  id: string;
  type: 'pickup' | 'delivery';
  orderId: string;
  customer: string;
  address: string;
  service: string;
  status: 'pending' | 'accepted' | 'in-progress' | 'completed';
  distance: string;
  estimatedTime: string;
  payment: number;
  items: string[];
  location?: {
    lat: number;
    lng: number;
  };
}

const TaskManagement: React.FC = () => {
  const { toast } = useToast();
  const [navigationTask, setNavigationTask] = useState<RiderTask | null>(null);
  const [tasks, setTasks] = useState<RiderTask[]>([
    {
      id: 'TASK001',
      type: 'pickup',
      orderId: 'ORD001',
      customer: 'John Doe',
      address: 'Westlands, Nairobi',
      service: 'Carpet Cleaning',
      status: 'pending',
      distance: '2.5 km',
      estimatedTime: '10 mins',
      payment: 150,
      items: ['Large carpet', 'Small rug'],
      location: {
        lat: -1.2641,
        lng: 36.8028
      }
    },
    {
      id: 'TASK002',
      type: 'delivery',
      orderId: 'ORD002',
      customer: 'Jane Smith',
      address: 'Karen, Nairobi',
      service: 'Duvet Cleaning',
      status: 'accepted',
      distance: '5.1 km',
      estimatedTime: '18 mins',
      payment: 200,
      items: ['Queen size duvet', '2 pillows'],
      location: {
        lat: -1.3152,
        lng: 36.7417
      }
    }
  ]);

  const updateTaskStatus = (taskId: string, newStatus: RiderTask['status']) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'accepted': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'in-progress': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    return type === 'pickup' 
      ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' 
      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
  };

  const getNextAction = (status: string) => {
    switch (status) {
      case 'pending': return 'Accept Task';
      case 'accepted': return 'Start Task';
      case 'in-progress': return 'Complete Task';
      default: return null;
    }
  };

  const getNextStatus = (status: string) => {
    switch (status) {
      case 'pending': return 'accepted';
      case 'accepted': return 'in-progress';
      case 'in-progress': return 'completed';
      default: return null;
    }
  };

  const handleNavigate = (task: RiderTask) => {
    if (task.location) {
      setNavigationTask(task);
    } else {
      toast({
        title: "Navigation Error",
        description: "Location information is not available for this task.",
        variant: "destructive"
      });
    }
  };

  const handleCallCustomer = (task: RiderTask) => {
    toast({
      title: "Calling Customer",
      description: `Initiating call to ${task.customer}`,
    });
  };

  if (navigationTask) {
    return (
      <InAppNavigation
        destination={{
          lat: navigationTask.location!.lat,
          lng: navigationTask.location!.lng,
          name: navigationTask.customer,
          address: navigationTask.address
        }}
        onClose={() => setNavigationTask(null)}
        estimatedTime={navigationTask.estimatedTime}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Available Tasks</h3>
        <Button size="sm" variant="outline">
          <Navigation className="h-4 w-4 mr-2" />
          View Map
        </Button>
      </div>
      
      <div className="grid gap-4">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-2">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  task.type === 'pickup' ? 'bg-orange-100 dark:bg-orange-900/30' : 'bg-green-100 dark:bg-green-900/30'
                }`}>
                  <Package className={`h-5 w-5 ${
                    task.type === 'pickup' ? 'text-orange-600 dark:text-orange-400' : 'text-green-600 dark:text-green-400'
                  }`} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                    {task.type === 'pickup' ? 'Pickup' : 'Delivery'} - {task.service}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Order #{task.orderId}</p>
                </div>
              </div>
              <div className="text-right mt-2 sm:mt-0">
                <p className="font-bold text-gray-800 dark:text-gray-200">{task.payment} KES</p>
                <Badge className={getStatusColor(task.status)}>
                  {task.status.toUpperCase()}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Customer: {task.customer}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{task.address}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Package className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Items: {task.items.join(', ')}
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Navigation className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Distance: {task.distance}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">ETA: {task.estimatedTime}</span>
                </div>
                <Badge className={getTypeColor(task.type)}>
                  {task.type.toUpperCase()}
                </Badge>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {getNextAction(task.status) && (
                <Button
                  size="sm"
                  onClick={() => updateTaskStatus(task.id, getNextStatus(task.status) as any)}
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                  {getNextAction(task.status)}
                </Button>
              )}
              
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleNavigate(task)}
              >
                <Navigation className="h-4 w-4 mr-2" />
                Navigate
              </Button>
              
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleCallCustomer(task)}
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Customer
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskManagement;
