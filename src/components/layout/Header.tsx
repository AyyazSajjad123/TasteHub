'use client';

import Link from 'next/link';
import { ChefHat } from 'lucide-react';
import { CartIcon } from '@/components/cart/CartIcon';
import { Button } from '../ui/button';
import { useUser } from '@/firebase';
import { UserNav } from '../auth/UserNav';
import { Skeleton } from '../ui/skeleton';
import { ThemeToggle } from '../theme/ThemeToggle';

export default function Header() {
  const { user, isUserLoading } = useUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <ChefHat className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg text-primary">
            TasteHub
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/menu"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Menu
          </Link>
          <Link
            href="/kds"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            KDS
          </Link>
          <Link
            href="/admin"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Admin
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <CartIcon />
          <ThemeToggle />
          {isUserLoading ? (
            <Skeleton className="h-8 w-8 rounded-full" />
          ) : user ? (
            <UserNav />
          ) : (
            <Button asChild variant="ghost">
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
