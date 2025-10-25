import { menuItems, categories } from '@/lib/mock-data';
import Menu from '@/components/menu/Menu';

export default function MenuPage() {
  // In a real app, you would fetch this data from an API
  const items = menuItems;
  const cats = categories;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-headline font-bold text-primary">
          Our Menu
        </h1>
        <p className="text-lg text-foreground/80 mt-2 max-w-2xl mx-auto">
          Explore our delicious offerings, crafted with the freshest ingredients.
        </p>
      </div>
      <Menu items={items} categories={cats} />
    </div>
  );
}
