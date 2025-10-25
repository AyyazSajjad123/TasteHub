import { OrderStatusTimeline } from "@/components/order/OrderStatusTimeline";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { menuItems } from "@/lib/mock-data";

export default function OrderStatusPage({ params }: { params: { id: string } }) {
  const { id } = params;

  // This is mock data for demonstration. In a real app, you'd fetch this from your database.
  const mockOrder = {
    id: id,
    items: [
      {
        ...menuItems[0],
        cartItemId: "ci1",
        quantity: 1,
        finalPrice: menuItems[0].price,
      },
    ],
    total: menuItems[0].price,
    status: "New" as const,
    orderType: "Dine-in" as const,
    customerName: "Jane Doe",
    tableNumber: 5,
    createdAt: new Date().toISOString(),
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Thank You for Your Order!</CardTitle>
            <CardDescription>
              Order ID: <span className="font-mono text-primary">{id}</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OrderStatusTimeline order={mockOrder} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
