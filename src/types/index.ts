
export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
  role: 'customer' | 'rider' | 'provider' | 'admin';
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Customer extends User {
  role: 'customer';
  address: string;
}

export interface Rider extends User {
  role: 'rider';
  motorbikeDetails: {
    plateNumber: string;
    model: string;
    year: string;
  };
  licenseNumber: string;
  idNumber: string;
  location: {
    lat: number;
    lng: number;
  };
  isAvailable: boolean;
  earnings: number;
}

export interface Provider extends User {
  role: 'provider';
  businessName: string;
  capacity: number;
  services: string[];
  location: {
    lat: number;
    lng: number;
  };
  isAvailable: boolean;
  earnings: number;
}

export interface Order {
  id: string;
  customerId: string;
  providerId?: string;
  riderId?: string;
  service: 'carpet-cleaning' | 'duvet-cleaning' | 'dry-cleaning' | 'wet-wash' | 'ironing-only' | 'whitening';
  status: 'pending' | 'assigned' | 'picked-up' | 'in-progress' | 'ready' | 'delivered' | 'completed';
  items: OrderItem[];
  pickupAddress: string;
  deliveryAddress: string;
  scheduledPickup: string;
  estimatedDelivery: string;
  pricing: {
    serviceAmount: number;
    transactionFee: number;
    total: number;
  };
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  type: string;
  quantity: number;
  description: string;
  specialInstructions?: string;
}

export interface Claim {
  id: string;
  orderId: string;
  customerId: string;
  type: 'lost' | 'damaged';
  description: string;
  evidence: string[];
  status: 'pending' | 'approved' | 'rejected' | 'compensated';
  compensationAmount?: number;
  createdAt: string;
}
