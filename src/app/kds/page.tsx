import { KdsBoard } from "@/components/kds/KdsBoard";
import { initialOrders } from "@/lib/mock-data";

export default function KdsPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b">
        <h1 className="text-2xl font-headline font-bold text-primary">Kitchen Display System</h1>
      </div>
      <div className="flex-grow overflow-auto p-4">
        <KdsBoard initialOrders={initialOrders} />
      </div>
    </div>
  );
}
