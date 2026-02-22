
import { useState } from 'react';
import { Order, OrderItem } from '../types';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const createOrder = async (orderData: Partial<Order>) => {
    setLoading(true);
    try {
      // Simulate API call
      const newOrder: Order = {
        id: `ORD${Date.now()}`,
        customerId: orderData.customerId || '1',
        service: orderData.service || 'carpet-cleaning',
        status: 'pending',
        items: orderData.items || [],
        pickupAddress: orderData.pickupAddress || '',
        deliveryAddress: orderData.deliveryAddress || '',
        scheduledPickup: orderData.scheduledPickup || new Date().toISOString(),
        estimatedDelivery: orderData.estimatedDelivery || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        pricing: {
          serviceAmount: 300,
          transactionFee: 15,
          total: 315
        },
        paymentStatus: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setOrders(prev => [...prev, newOrder]);
      return newOrder;
    } catch (error) {
      throw new Error('Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  return {
    orders,
    createOrder,
    loading
  };
};
