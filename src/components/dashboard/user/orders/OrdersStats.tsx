import {
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle,
} from "lucide-react";
import type { Order } from "./types";

export function OrdersStats({ orders }: { orders: Order[] }) {
  const pendingCount = orders.filter((order) =>
    ["pending", "confirmed", "processing"].includes(order.orderStatus),
  ).length;
  const shippedCount = orders.filter(
    (order) => order.orderStatus === "shipped",
  ).length;
  const deliveredCount = orders.filter(
    (order) => order.orderStatus === "delivered",
  ).length;

  const stats = [
    {
      title: "Total Orders",
      value: String(orders.length).padStart(2, "0"),
      icon: ShoppingBag,
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Pending",
      value: String(pendingCount).padStart(2, "0"),
      icon: Clock,
      color: "bg-yellow-50 text-yellow-700",
    },
    {
      title: "Shipped",
      value: String(shippedCount).padStart(2, "0"),
      icon: Truck,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Delivered",
      value: String(deliveredCount).padStart(2, "0"),
      icon: CheckCircle,
      color: "bg-purple-50 text-purple-700",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
            >
              <Icon size={21} />
            </div>

            <p className="mt-4 text-sm text-gray-500">{stat.title}</p>

            <h2 className="mt-1 text-2xl font-bold text-gray-900">
              {stat.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}
