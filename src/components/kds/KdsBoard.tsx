'use client';

import { useState } from "react";
import type { Order, OrderStatus } from "@/lib/types";
import { OrderTicket } from "./OrderTicket";

const columns: OrderStatus[] = ["New", "In Progress", "Ready"];

export function KdsBoard({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  const moveOrder = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };
  
  const handleComplete = (orderId: string) => {
    setOrders((prevOrders) => prevOrders.filter(o => o.id !== orderId));
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
      {columns.map((status) => (
        <div key={status} className="bg-muted/50 rounded-lg flex flex-col">
          <h2 className="text-lg font-headline font-semibold p-4 border-b">{status}</h2>
          <div className="p-4 space-y-4 overflow-y-auto flex-grow">
            {orders
              .filter((order) => order.status === status)
              .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
              .map((order) => (
                <OrderTicket key={order.id} order={order} onMove={moveOrder} onComplete={handleComplete} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
