import type { Order, OrderStatus } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { ArrowRight, Check } from "lucide-react";

interface OrderTicketProps {
  order: Order;
  onMove: (orderId: string, newStatus: OrderStatus) => void;
  onComplete: (orderId: string) => void;
}

export function OrderTicket({ order, onMove, onComplete }: OrderTicketProps) {
  const timeSince = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
  };
  
  const getNextStatus = (): OrderStatus | null => {
    if (order.status === 'New') return 'In Progress';
    if (order.status === 'In Progress') return 'Ready';
    return null;
  }
  
  const nextStatus = getNextStatus();

  return (
    <Card className="bg-card shadow-md">
      <CardHeader>
        <CardTitle className="text-lg flex justify-between">
          <span>{order.orderType === 'Dine-in' ? `Table ${order.tableNumber}` : order.customerName}</span>
          <span className="font-mono text-sm">{order.id}</span>
        </CardTitle>
        <CardDescription>{timeSince(order.createdAt)}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {order.items.map((item) => (
            <li key={item.cartItemId} className="flex justify-between">
              <span>
                <span className="font-bold">{item.quantity}x</span> {item.name}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        {nextStatus ? (
          <Button className="w-full" onClick={() => onMove(order.id, nextStatus)}>
            {nextStatus} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => onComplete(order.id)}>
            Complete Order <Check className="ml-2 h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
