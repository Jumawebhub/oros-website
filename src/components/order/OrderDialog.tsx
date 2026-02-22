
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Button } from '../ui/button';
import OrderForm from './OrderForm';
import { PlusIcon } from 'lucide-react';

const OrderDialog: React.FC = () => {
  const [open, setOpen] = useState(false);

  const handleOrderCreated = () => {
    setOpen(false);
    // Could add a toast notification here
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-24 bg-emerald-500 hover:bg-emerald-600 flex flex-col items-center justify-center space-y-2">
          <PlusIcon className="h-6 w-6" />
          <span>New Order</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Order</DialogTitle>
        </DialogHeader>
        <OrderForm onOrderCreated={handleOrderCreated} />
      </DialogContent>
    </Dialog>
  );
};

export default OrderDialog;
