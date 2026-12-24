import {
  CheckCircle2,
  Circle,
  Clock,
  Package,
  RotateCcw,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { formatSaleDateTime } from "./sales-utils";
import type { SellerSaleTimelineItem } from "./types";

const TIMELINE_ICONS: Record<string, React.ElementType> = {
  pending: Clock,
  confirmed: CheckCircle2,
  processing: Package,
  shipped: Truck,
  delivered: ShoppingBag,
  cancelled: XCircle,
  refunded: RotateCcw,
};

interface OrderTimelineProps {
  timeline: SellerSaleTimelineItem[];
  className?: string;
}

export function OrderTimeline({ timeline, className }: OrderTimelineProps) {
  return (
    <section
      aria-label="Order status timeline"
      className={cn(
        "rounded-2xl border border-gray-100 bg-white p-5 shadow-sm",
        className,
      )}
    >
      <div className="mb-5 flex items-center gap-2">
        <Clock size={19} className="text-leaf" aria-hidden="true" />
        <h2 className="font-bold text-gray-900">Order Status Timeline</h2>
      </div>

      {timeline.length === 0 ? (
        <p className="text-sm text-gray-500">
          No status history is available for this order.
        </p>
      ) : (
        <ol className="relative space-y-6">
          {timeline.map((item, index) => {
            const Icon = TIMELINE_ICONS[item.status] ?? Circle;
            const isLast = index === timeline.length - 1;

            return (
              <li key={`${item.status}-${index}`} className="relative flex gap-4">
                {!isLast ? (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute left-[15px] top-9 h-[calc(100%-12px)] w-0.5",
                      item.completed ? "bg-leaf" : "bg-gray-200",
                    )}
                  />
                ) : null}

                <div
                  className={cn(
                    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    item.completed
                      ? item.status === "cancelled"
                        ? "bg-red-50 text-red-600"
                        : "bg-green-100 text-leaf"
                      : "bg-gray-100 text-gray-400",
                  )}
                >
                  <Icon size={17} aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1 pb-1">
                  <h3
                    className={cn(
                      "text-sm font-semibold",
                      item.completed ? "text-gray-900" : "text-gray-400",
                    )}
                  >
                    {item.label}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-xs leading-relaxed",
                      item.completed ? "text-gray-500" : "text-gray-400",
                    )}
                  >
                    {item.description}
                  </p>
                  {item.date ? (
                    <p className="mt-1.5 text-xs text-gray-400">
                      {formatSaleDateTime(item.date)}
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
