'use client';

import { useEffect, useState } from 'react';
import { generateOrderTimeline } from '@/ai/flows/real-time-order-timeline';
import type { Order } from '@/lib/types';
import {
  FileText,
  ChefHat,
  Package,
  CheckCircle2,
  Loader,
} from 'lucide-react';
import { Progress } from '../ui/progress';

interface OrderStatusTimelineProps {
  order: Order;
}

const statusIcons = {
  'Order placed': FileText,
  'Preparing your order': ChefHat,
  'Order is ready': Package,
  'Order delivered': CheckCircle2,
  default: Loader,
};

type StatusKey = keyof typeof statusIcons;

export function OrderStatusTimeline({ order }: OrderStatusTimelineProps) {
  const [timelineEvents, setTimelineEvents] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    async function fetchTimeline() {
      try {
        const input = {
          orderId: order.id,
          items: order.items.map((item) => `${item.name} (x${item.quantity})`),
          orderTime: order.createdAt,
          restaurantName: 'TasteHub',
        };
        const result = await generateOrderTimeline(input);
        
        // Let's create a more structured timeline for display
        const friendlyTimeline = [
            `Order placed - ${new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
            'Preparing your order - Est. 15 minutes',
            'Order is ready - Est. 20 minutes',
            'Order delivered - Est. 30 minutes',
        ];

        setTimelineEvents(friendlyTimeline);
      } catch (e) {
        console.error('Failed to generate timeline:', e);
        setError('Could not load order timeline. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    fetchTimeline();
  }, [order]);
  
  useEffect(() => {
    if (timelineEvents.length > 0) {
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev < timelineEvents.length - 1) {
            return prev + 1;
          }
          clearInterval(interval);
          return prev;
        });
      }, 7000); // Move to next step every 7 seconds for demonstration
      return () => clearInterval(interval);
    }
  }, [timelineEvents]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
        <Loader className="animate-spin text-primary h-12 w-12" />
        <p className="font-headline text-xl">Generating your live timeline...</p>
        <p className="text-muted-foreground">This may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-destructive p-8">{error}</div>;
  }

  const progressPercentage = ((currentStep + 1) / timelineEvents.length) * 100;

  return (
    <div className="space-y-8">
      <div>
        <Progress value={progressPercentage} className="w-full h-2" />
        <p className="text-center text-sm text-muted-foreground mt-2">{timelineEvents[currentStep]}</p>
      </div>
      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-border"></div>

        {timelineEvents.map((event, index) => {
          const [statusText] = event.split(' - ');
          const statusKey = statusText.trim() as StatusKey;
          const Icon = statusIcons[statusKey] || statusIcons.default;
          const isCompleted = index <= currentStep;
          const isCurrent = index === currentStep;

          return (
            <div key={index} className="relative mb-8">
              <div
                className={`absolute left-0 top-1.5 transform -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-300 ${
                  isCompleted ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}
              >
                <Icon className={`h-4 w-4 ${isCurrent ? 'animate-pulse' : ''}`} />
              </div>
              <div className={`transition-opacity duration-300 ${!isCompleted && 'opacity-50'}`}>
                <p className="font-semibold">{statusText}</p>
                <p className="text-sm text-muted-foreground">
                  {event.substring(statusText.length + 3)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
