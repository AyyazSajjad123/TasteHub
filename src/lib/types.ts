export type Category =
  | 'Appetizers'
  | 'Main Courses'
  | 'Desserts'
  | 'Drinks'
  | 'Pakistani'
  | 'Indian'
  | 'Chinese';

export interface Addon {
  id: string;
  name: string;
  price: number;
}

export interface Variant {
  id:string;
  name: string;
  priceModifier: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageHint: string;
  category: Category;
  variants?: Variant[];
  addons?: Addon[];
  allergens?: string[];
}

export interface CartItem extends MenuItem {
  cartItemId: string;
  quantity: number;
  selectedVariant?: Variant;
  selectedAddons?: Addon[];
  finalPrice: number;
}

export type OrderStatus = 'New' | 'In Progress' | 'Ready' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export type OrderType = 'Dine-in' | 'Takeaway' | 'Delivery';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  orderType: OrderType;
  customerName: string;
  tableNumber?: number;
  createdAt: string; // ISO string
}
