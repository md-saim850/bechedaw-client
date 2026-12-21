import { cn } from "@/lib/utils";
import { formatSaleStatusLabel } from "./sales-utils";

const ORDER_STATUS_STYLES: Record<string, { badge: string; dot: string }> = {
  pending: {
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-500",
  },
  confirmed: {
    badge: "bg-blue-50 text-blue-700 ring-blue-200",
    dot: "bg-blue-500",
  },
  processing: {
    badge: "bg-purple-50 text-purple-700 ring-purple-200",
    dot: "bg-purple-500",
  },
  shipped: {
    badge: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    dot: "bg-indigo-500",
  },
  delivered: {
    badge: "bg-green-50 text-green-700 ring-green-200",
    dot: "bg-green-500",
  },
  cancelled: {
    badge: "bg-red-50 text-red-700 ring-red-200",
    dot: "bg-red-500",
  },
};

interface OrderStatusBadgeProps {
  status: string;
  className?: string;
}

export function OrderStatusBadge({
  status,
  className,
}: OrderStatusBadgeProps) {
  const normalized = status.trim().toLowerCase() || "unknown";
  const style = ORDER_STATUS_STYLES[normalized] ?? {
    badge: "bg-gray-100 text-gray-600 ring-gray-200",
    dot: "bg-gray-400",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        style.badge,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
      {formatSaleStatusLabel(normalized)}
    </span>
  );
}
