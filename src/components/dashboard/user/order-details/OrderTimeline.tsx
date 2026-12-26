import {
  CheckCircle2,
  Circle,
  Clock,
  Package,
  Truck,
  ShoppingBag,
  XCircle,
} from "lucide-react";

import { OrderDetails } from "./types";

const icons: Record<string, React.ElementType> = {
  pending: Clock,
  confirmed: CheckCircle2,
  processing: Package,
  shipped: Truck,
  delivered: ShoppingBag,
  cancelled: XCircle,
};

export function OrderTimeline({
  timeline,
}: {
  timeline: OrderDetails["timeline"];
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h2 className="mb-6 font-bold text-gray-900">Order Tracking</h2>

      <div className="relative space-y-7">
        {timeline.map((item, index) => {
          const Icon = icons[item.status] || Circle;
          const title =
            item.label ||
            item.status.charAt(0).toUpperCase() + item.status.slice(1);

          return (
            <div key={`${item.status}-${index}`} className="relative flex gap-4">
              {index !== timeline.length - 1 && (
                <div
                  className={`absolute left-[15px] top-9 h-full w-0.5 ${
                    item.completed ? "bg-leaf" : "bg-gray-200"
                  }`}
                />
              )}

              <div
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  item.completed
                    ? "bg-green-100 text-leaf"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <Icon size={17} />
              </div>

              <div className="flex-1 pb-2">
                <h3
                  className={`text-sm font-semibold ${
                    item.completed ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {item.description}
                </p>

                {item.date && (
                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(item.date).toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
