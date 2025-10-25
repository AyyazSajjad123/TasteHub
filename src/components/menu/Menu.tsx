'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MenuItemCard } from './MenuItemCard';
import type { MenuItem, Category } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface MenuProps {
  items: MenuItem[];
  categories: Category[];
}

export default function Menu({ items, categories }: MenuProps) {
  return (
    <Tabs defaultValue={categories[0]} className="w-full">
      <div className="relative">
        <ScrollArea className="max-w-full whitespace-nowrap">
          <TabsList className="inline-flex h-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="py-2">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </ScrollArea>
      </div>

      {categories.map((category) => (
        <TabsContent key={category} value={category}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
            {items
              .filter((item) => item.category === category)
              .map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
