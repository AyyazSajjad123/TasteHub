'use client';

import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '../ui/separator';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function CheckoutForm() {
  const { state, totalPrice, dispatch } = useCart();
  const { items } = state;
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const [orderType, setOrderType] = useState('Dine-in');
  const [tableNumber, setTableNumber] = useState('');

  useEffect(() => {
    const tableFromQuery = searchParams.get('table');
    if (tableFromQuery) {
      setOrderType('Dine-in');
      setTableNumber(tableFromQuery);
    }
  }, [searchParams]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Empty Cart',
        description: 'You cannot place an order with an empty cart.',
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    const customerName = formData.get('name') as string;

    if (!customerName) {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please enter your name.',
        });
        return;
    }

    const orderId = `ORD-${Date.now()}`;
    // In a real app, you would send this data to your backend
    console.log({
      orderId,
      customerName,
      orderType,
      tableNumber: orderType === 'Dine-in' ? tableNumber : undefined,
      items,
      totalPrice,
    });

    toast({
      title: 'Order Placed!',
      description: 'Your order has been successfully placed.',
    });

    dispatch({ type: 'CLEAR_CART' });

    router.push(`/order/${orderId}`);
  };

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div>
        <h3 className="text-2xl font-headline font-semibold mb-4">Order Summary</h3>
        <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            {items.map(item => (
                <div key={item.cartItemId} className="flex items-center gap-4">
                    <Image src={item.image} alt={item.name} width={64} height={64} className="rounded-md object-cover" data-ai-hint={item.imageHint}/>
                    <div className="flex-grow">
                        <p className="font-semibold">{item.name} <span className="text-sm text-muted-foreground">x {item.quantity}</span></p>
                        <p className="text-sm text-muted-foreground">{item.selectedVariant?.name}</p>
                    </div>
                    <p className="font-semibold">${(item.finalPrice * item.quantity).toFixed(2)}</p>
                </div>
            ))}
        </div>
        <Separator className="my-6" />
        <div className="space-y-2">
            <div className="flex justify-between">
                <p>Subtotal</p>
                <p>${totalPrice.toFixed(2)}</p>
            </div>
            <div className="flex justify-between">
                <p>Taxes & Fees</p>
                <p>$0.00</p>
            </div>
            <div className="flex justify-between font-bold text-xl">
                <p>Total</p>
                <p>${totalPrice.toFixed(2)}</p>
            </div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <h3 className="text-2xl font-headline font-semibold mb-4">Your Details</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="John Doe" required />
            </div>
             <div className="space-y-2">
              <Label htmlFor="phone">Phone Number (Optional)</Label>
              <Input id="phone" name="phone" placeholder="+1 (555) 123-4567" />
            </div>
          </div>
        </div>

        <div>
            <h3 className="text-2xl font-headline font-semibold mb-4">Order Type</h3>
            <RadioGroup value={orderType} onValueChange={setOrderType} className="flex gap-4">
              <Label htmlFor="dine-in" className="flex items-center gap-2 border rounded-md p-4 flex-1 cursor-pointer has-[input:checked]:bg-secondary has-[input:checked]:border-primary">
                <RadioGroupItem value="Dine-in" id="dine-in" />
                Dine-in
              </Label>
              <Label htmlFor="takeaway" className="flex items-center gap-2 border rounded-md p-4 flex-1 cursor-pointer has-[input:checked]:bg-secondary has-[input:checked]:border-primary">
                <RadioGroupItem value="Takeaway" id="takeaway" />
                Takeaway
              </Label>
              <Label htmlFor="delivery" className="flex items-center gap-2 border rounded-md p-4 flex-1 cursor-pointer has-[input:checked]:bg-secondary has-[input:checked]:border-primary">
                <RadioGroupItem value="Delivery" id="delivery" />
                Delivery
              </Label>
            </RadioGroup>
            {orderType === 'Dine-in' && (
                <div className="mt-4 space-y-2">
                    <Label htmlFor="table-number">Table Number</Label>
                    <Input id="table-number" name="tableNumber" placeholder="e.g., 5" required value={tableNumber} onChange={e => setTableNumber(e.target.value)} />
                </div>
            )}
        </div>
        
        <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          Place Order
        </Button>
      </form>
    </div>
  );
}
