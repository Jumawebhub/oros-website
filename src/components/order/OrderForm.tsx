import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Calendar, MapPin, Clock, Package } from 'lucide-react';
import { OrderItem } from '../../types';
import { useOrders } from '../../hooks/useOrders';
import { useAuth } from '../../contexts/AuthContext';
import ServiceSearch from './ServiceSearch';
import ImageUpload from './ImageUpload';

interface OrderFormProps {
  onOrderCreated?: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ onOrderCreated }) => {
  const { user } = useAuth();
  const { createOrder, loading } = useOrders();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: 'carpet-cleaning',
    items: [] as OrderItem[],
    pickupAddress: '',
    deliveryAddress: '',
    scheduledPickup: '',
    specialInstructions: '',
    images: [] as File[]
  });

  const services = [
    { id: 'carpet-cleaning', name: 'Carpet Cleaning', price: 300, description: 'Deep cleaning for carpets and rugs' },
    { id: 'duvet-cleaning', name: 'Duvet Cleaning', price: 300, description: 'Complete duvet wash and dry service' },
    { id: 'dry-cleaning', name: 'Dry Cleaning', price: 250, description: 'Professional dry cleaning for delicate items' },
    { id: 'wet-wash', name: 'Wet Wash & Iron', price: 200, description: 'Traditional wash with ironing service' },
    { id: 'ironing-only', name: 'Ironing Only', price: 150, description: 'Professional ironing service' },
    { id: 'whitening', name: 'Whitening Service', price: 300, description: 'Specialized whitening for white garments' }
  ];

  const addItem = () => {
    const newItem: OrderItem = {
      id: Date.now().toString(),
      type: 'item',
      quantity: 1,
      description: '',
      specialInstructions: ''
    };
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const updateItem = (index: number, field: keyof OrderItem, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const removeItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async () => {
    if (!user) return;
    
    try {
      await createOrder({
        customerId: user.id,
        service: formData.service as any,
        items: formData.items,
        pickupAddress: formData.pickupAddress,
        deliveryAddress: formData.deliveryAddress,
        scheduledPickup: formData.scheduledPickup
      });
      
      onOrderCreated?.();
    } catch (error) {
      console.error('Failed to create order:', error);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Select Service</h3>
      <ServiceSearch
        services={services}
        selectedService={formData.service}
        onServiceSelect={(serviceId) => setFormData(prev => ({ ...prev, service: serviceId }))}
      />
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Add Items & Photos</h3>
        <Button onClick={addItem} size="sm">
          <Package className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>
      
      {/* Image Upload Section */}
      <ImageUpload
        onImagesChange={(images) => setFormData(prev => ({ ...prev, images }))}
        maxImages={3}
      />

      {/* Items Section */}
      {formData.items.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No items added yet. Click "Add Item" to get started.
        </div>
      ) : (
        <div className="space-y-4">
          <h4 className="font-medium">Item Details</h4>
          {formData.items.map((item, index) => (
            <div key={item.id} className="p-4 border rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor={`item-desc-${index}`}>Description</Label>
                  <Input
                    id={`item-desc-${index}`}
                    value={item.description}
                    onChange={(e) => updateItem(index, 'description', e.target.value)}
                    placeholder="e.g., Large carpet, Suit, etc."
                  />
                </div>
                <div>
                  <Label htmlFor={`item-qty-${index}`}>Quantity</Label>
                  <Input
                    id={`item-qty-${index}`}
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value))}
                  />
                </div>
                <div className="flex items-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeItem(index)}
                    className="text-red-600"
                  >
                    Remove
                  </Button>
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor={`item-instructions-${index}`}>Special Instructions</Label>
                <Input
                  id={`item-instructions-${index}`}
                  value={item.specialInstructions || ''}
                  onChange={(e) => updateItem(index, 'specialInstructions', e.target.value)}
                  placeholder="Any special handling instructions..."
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Pickup & Delivery Details</h3>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="pickup-address">Pickup Address</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="pickup-address"
              value={formData.pickupAddress}
              onChange={(e) => setFormData(prev => ({ ...prev, pickupAddress: e.target.value }))}
              placeholder="Enter pickup address"
              className="pl-10"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="delivery-address">Delivery Address</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="delivery-address"
              value={formData.deliveryAddress}
              onChange={(e) => setFormData(prev => ({ ...prev, deliveryAddress: e.target.value }))}
              placeholder="Enter delivery address"
              className="pl-10"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="scheduled-pickup">Preferred Pickup Time</Label>
          <div className="relative">
            <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="scheduled-pickup"
              type="datetime-local"
              value={formData.scheduledPickup}
              onChange={(e) => setFormData(prev => ({ ...prev, scheduledPickup: e.target.value }))}
              className="pl-10"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => {
    const selectedService = services.find(s => s.id === formData.service);
    const serviceAmount = selectedService?.price || 0;
    const transactionFee = Math.round(serviceAmount * 0.05);
    const total = serviceAmount + transactionFee;

    return (
      <div className="space-y-6">
        <h3 className="text-lg font-semibold">Order Summary</h3>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Service:</span>
              <span className="font-medium">{selectedService?.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Items:</span>
              <span>{formData.items.length} item(s)</span>
            </div>
            <div className="flex justify-between">
              <span>Pickup:</span>
              <span className="text-sm">{formData.pickupAddress}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery:</span>
              <span className="text-sm">{formData.deliveryAddress}</span>
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Service Amount:</span>
              <span>{serviceAmount} KES</span>
            </div>
            <div className="flex justify-between">
              <span>Transaction Fee:</span>
              <span>{transactionFee} KES</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>{total} KES</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">New Order</h2>
          <span className="text-sm text-gray-500">Step {step} of 4</span>
        </div>
        
        <div className="flex space-x-2">
          {[1, 2, 3, 4].map(stepNum => (
            <div
              key={stepNum}
              className={`flex-1 h-2 rounded ${
                stepNum <= step ? 'bg-emerald-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}

      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={() => setStep(prev => Math.max(1, prev - 1))}
          disabled={step === 1}
        >
          Previous
        </Button>
        
        {step < 4 ? (
          <Button
            onClick={() => setStep(prev => Math.min(4, prev + 1))}
            disabled={
              (step === 2 && formData.items.length === 0) ||
              (step === 3 && (!formData.pickupAddress || !formData.deliveryAddress))
            }
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-emerald-500 hover:bg-emerald-600"
          >
            {loading ? 'Creating Order...' : 'Place Order'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default OrderForm;
