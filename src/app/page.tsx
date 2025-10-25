import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { QrCode, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline font-bold text-primary">
            Welcome to TasteHub
          </h1>
          <p className="text-lg text-foreground/80 max-w-xl mx-auto lg:mx-0">
            Your seamless journey from craving to satisfaction starts here.
            Browse our menu, place your order, and track it live.
          </p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/menu">
                Browse Menu <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/kds">
                Kitchen View
              </Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          <Card className="w-full max-w-sm bg-card/80 backdrop-blur-sm shadow-xl">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                 <div className="p-4 bg-white rounded-lg shadow-inner">
                    <QrCode className="h-32 w-32 text-primary" />
                 </div>
              </div>
              <h2 className="text-2xl font-headline font-semibold text-primary">
                Order from your Table
              </h2>
              <p className="text-muted-foreground mt-2 mb-4">
                Scan the QR code on your table to start your order instantly.
              </p>
              <Button asChild variant="link" className="text-accent">
                <Link href="/menu?table=5">
                  Or click here to simulate ordering from Table 5
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
