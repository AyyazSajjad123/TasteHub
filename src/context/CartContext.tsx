'use client';

import type { CartItem, MenuItem, Variant, Addon } from '@/lib/types';
import React, { createContext, useContext, useReducer, useMemo } from 'react';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { item: MenuItem; quantity: number; variant?: Variant; addons?: Addon[] } }
  | { type: 'REMOVE_ITEM'; payload: { cartItemId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { cartItemId: string; quantity: number } }
  | { type: 'CLEAR_CART' };

const initialState: CartState = {
  items: [],
};

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  itemCount: number;
  totalPrice: number;
} | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item, quantity, variant, addons } = action.payload;
      const cartItemId = `${item.id}-${variant?.id || 'base'}-${addons?.map(a => a.id).join('-') || 'none'}`;
      
      const existingItemIndex = state.items.findIndex(i => i.cartItemId === cartItemId);
      
      let finalPrice = item.price;
      if (variant) finalPrice += variant.priceModifier;
      if (addons) finalPrice += addons.reduce((sum, addon) => sum + addon.price, 0);

      if (existingItemIndex > -1) {
        const newItems = [...state.items];
        newItems[existingItemIndex].quantity += quantity;
        return { ...state, items: newItems };
      }
      
      const newItem: CartItem = {
        ...item,
        cartItemId,
        quantity,
        selectedVariant: variant,
        selectedAddons: addons,
        finalPrice,
      };

      return { ...state, items: [...state.items, newItem] };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.cartItemId !== action.payload.cartItemId),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
            ...state,
            items: state.items.filter(item => item.cartItemId !== action.payload.cartItemId),
        };
      }
      return {
        ...state,
        items: state.items.map(item =>
          item.cartItemId === action.payload.cartItemId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
}

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const itemCount = useMemo(() => {
    return state.items.reduce((sum, item) => sum + item.quantity, 0);
  }, [state.items]);

  const totalPrice = useMemo(() => {
    return state.items.reduce((sum, item) => sum + item.finalPrice * item.quantity, 0);
  }, [state.items]);
  
  return (
    <CartContext.Provider value={{ state, dispatch, itemCount, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
