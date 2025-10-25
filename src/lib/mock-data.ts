import type { MenuItem, Category, Order } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const findImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  return {
    url: img?.imageUrl || `https://picsum.photos/seed/${id}/600/400`,
    hint: img?.imageHint || 'food image',
  };
};

export const categories: Category[] = [
  'Appetizers',
  'Main Courses',
  'Pakistani',
  'Indian',
  'Chinese',
  'Desserts',
  'Drinks',
];

export const menuItems: MenuItem[] = [
  {
    id: 'pizza-margherita',
    name: 'Margherita Pizza',
    description:
      'Classic pizza with San Marzano tomatoes, fresh mozzarella, basil, and a drizzle of olive oil.',
    price: 12.99,
    image: findImage('pizza-margherita').url,
    imageHint: findImage('pizza-margherita').hint,
    category: 'Main Courses',
    variants: [
      { id: 'v1', name: '10-inch', priceModifier: 0 },
      { id: 'v2', name: '14-inch', priceModifier: 4 },
    ],
    addons: [
      { id: 'a1', name: 'Extra Cheese', price: 2 },
      { id: 'a2', name: 'Olives', price: 1.5 },
    ],
    allergens: ['Gluten', 'Dairy'],
  },
  {
    id: 'burger-classic',
    name: 'Classic Beef Burger',
    description:
      'A juicy 1/3 lb beef patty with cheddar cheese, lettuce, tomato, onions, and our signature sauce on a brioche bun.',
    price: 10.5,
    image: findImage('burger-classic').url,
    imageHint: findImage('burger-classic').hint,
    category: 'Main Courses',
    addons: [
      { id: 'a3', name: 'Add Bacon', price: 2.5 },
      { id: 'a4', name: 'Avocado', price: 2 },
    ],
    allergens: ['Gluten', 'Dairy'],
  },
  {
    id: 'salad-caesar',
    name: 'Caesar Salad',
    description:
      'Crisp romaine lettuce, house-made croutons, parmesan cheese, and creamy Caesar dressing.',
    price: 8.99,
    image: findImage('salad-caesar').url,
    imageHint: findImage('salad-caesar').hint,
    category: 'Appetizers',
    addons: [
        { id: 'a5', name: 'Grilled Chicken', price: 4 },
        { id: 'a6', name: 'Shrimp', price: 6 },
    ],
    allergens: ['Dairy', 'Fish'],
  },
    {
    id: 'samosa-appetizer',
    name: 'Samosa',
    description: 'Crispy pastry filled with spiced potatoes and peas, served with chutney.',
    price: 5.99,
    image: findImage('samosa-appetizer').url,
    imageHint: findImage('samosa-appetizer').hint,
    category: 'Appetizers',
    allergens: ['Gluten'],
  },
  {
    id: 'spring-rolls-appetizer',
    name: 'Spring Rolls',
    description: 'Crispy rolls filled with vegetables, served with a sweet chili sauce.',
    price: 6.50,
    image: findImage('spring-rolls-appetizer').url,
    imageHint: findImage('spring-rolls-appetizer').hint,
    category: 'Appetizers',
    allergens: ['Gluten', 'Soy'],
  },
  {
    id: 'pasta-carbonara',
    name: 'Spaghetti Carbonara',
    description:
      'Traditional carbonara with pancetta, pecorino romano, black pepper, and a creamy egg yolk sauce.',
    price: 14.5,
    image: findImage('pasta-carbonara').url,
    imageHint: findImage('pasta-carbonara').hint,
    category: 'Main Courses',
    allergens: ['Gluten', 'Dairy', 'Egg'],
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with chicken and a blend of traditional spices.',
    price: 15.99,
    image: findImage('chicken-biryani').url,
    imageHint: findImage('chicken-biryani').hint,
    category: 'Pakistani',
    allergens: [],
  },
  {
    id: 'chicken-karahi',
    name: 'Chicken Karahi',
    description: 'A rich and spicy chicken curry cooked in a karahi (wok) with tomatoes, ginger, and green chilies.',
    price: 16.50,
    image: findImage('chicken-karahi').url,
    imageHint: findImage('chicken-karahi').hint,
    category: 'Pakistani',
    allergens: [],
  },
  {
    id: 'seekh-kebab',
    name: 'Seekh Kebab',
    description: 'Minced meat kebabs, seasoned with spices and grilled on skewers.',
    price: 13.50,
    image: findImage('seekh-kebab').url,
    imageHint: findImage('seekh-kebab').hint,
    category: 'Pakistani',
    allergens: [],
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    description: 'Grilled chicken simmered in a smooth, creamy tomato-based gravy.',
    price: 17.00,
    image: findImage('butter-chicken').url,
    imageHint: findImage('butter-chicken').hint,
    category: 'Indian',
    allergens: ['Dairy', 'Nuts'],
  },
  {
    id: 'palak-paneer',
    name: 'Palak Paneer',
    description: 'Indian cottage cheese (paneer) in a creamy spinach gravy.',
    price: 14.00,
    image: findImage('palak-paneer').url,
    imageHint: findImage('palak-paneer').hint,
    category: 'Indian',
    allergens: ['Dairy'],
  },
  {
    id: 'chicken-manchurian',
    name: 'Chicken Manchurian',
    description: 'Crispy chicken pieces tossed in a tangy and savory Manchurian sauce.',
    price: 15.50,
    image: findImage('chicken-manchurian').url,
    imageHint: findImage('chicken-manchurian').hint,
    category: 'Chinese',
    allergens: ['Gluten', 'Soy'],
  },
  {
    id: 'kung-pao-chicken',
    name: 'Kung Pao Chicken',
    description: 'A spicy, stir-fried Chinese dish made with chicken, peanuts, vegetables, and chili peppers.',
    price: 16.00,
    image: findImage('kung-pao-chicken').url,
    imageHint: findImage('kung-pao-chicken').hint,
    category: 'Chinese',
    allergens: ['Peanuts', 'Soy'],
  },
  {
    id: 'tiramisu-dessert',
    name: 'Tiramisu',
    description:
      'Layers of coffee-soaked ladyfingers and a rich, airy mascarpone cream, dusted with cocoa powder.',
    price: 7.0,
    image: findImage('tiramisu-dessert').url,
    imageHint: findImage('tiramisu-dessert').hint,
    category: 'Desserts',
    allergens: ['Gluten', 'Dairy', 'Egg'],
  },
  {
    id: 'lemonade-drink',
    name: 'Fresh Lemonade',
    description: 'A refreshing blend of fresh-squeezed lemons, water, and a touch of sweetness.',
    price: 3.5,
    image: findImage('lemonade-drink').url,
    imageHint: findImage('lemonade-drink').hint,
    category: 'Drinks',
    allergens: [],
  },
   {
    id: 'steak-main',
    name: 'Ribeye Steak',
    description:
      '12oz Ribeye steak, grilled to perfection, served with garlic mashed potatoes and seasonal vegetables.',
    price: 28.00,
    image: findImage('steak-main').url,
    imageHint: findImage('steak-main').hint,
    category: 'Main Courses',
    allergens: [],
  },
  {
    id: 'sushi-rolls',
    name: 'Dragon Roll',
    description:
      'Shrimp tempura and cucumber, topped with avocado, eel, and tobiko. Served with eel sauce.',
    price: 16.00,
    image: findImage('sushi-rolls').url,
    imageHint: findImage('sushi-rolls').hint,
    category: 'Main Courses',
    allergens: ['Gluten', 'Soy', 'Fish', 'Shellfish'],
  },
];

export const initialOrders: Order[] = [
    {
        id: 'ORD-001',
        items: [
            {...menuItems[0], cartItemId: 'ci1', quantity: 1, finalPrice: menuItems[0].price},
            {...menuItems[2], cartItemId: 'ci2', quantity: 2, finalPrice: menuItems[2].price},
        ],
        total: menuItems[0].price + (menuItems[2].price * 2),
        status: 'New',
        orderType: 'Dine-in',
        customerName: 'Table 3',
        tableNumber: 3,
        createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    },
    {
        id: 'ORD-002',
        items: [
            {...menuItems[1], cartItemId: 'ci3', quantity: 1, finalPrice: menuItems[1].price},
        ],
        total: menuItems[1].price,
        status: 'In Progress',
        orderType: 'Takeaway',
        customerName: 'John D.',
        createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    },
    {
        id: 'ORD-003',
        items: [
            {...menuItems[4], cartItemId: 'ci4', quantity: 1, finalPrice: menuItems[4].price},
            {...menuItems[5], cartItemId: 'ci5', quantity: 1, finalPrice: menuItems[5].price},
        ],
        total: menuItems[4].price + menuItems[5].price,
        status: 'New',
        orderType: 'Delivery',
        customerName: 'Sarah K.',
        createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    }
];
