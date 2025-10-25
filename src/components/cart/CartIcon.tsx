'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartSidebar } from './CartSidebar';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export function CartIcon() {
  const { itemCount } = useCart();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        onClick={() => setSidebarOpen(true)}
        aria-label={`Open cart with ${itemCount} items`}
      >
        <ShoppingCart className="h-5 w-5" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs text-accent-foreground font-bold">
            {itemCount}
          </span>
        )}
      </Button>
      <CartSidebar open={isSidebarOpen} onOpenChange={setSidebarOpen} />
    </>
  );
}
