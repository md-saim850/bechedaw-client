import { cn } from "@/lib/utils";
import { formatSaleStatusLabel } from "./sales-utils";

const PAYMENT_STATUS_STYLES: Record<
  string,
  { badge: string; dot: string }
> = {
  paid: {
    badge: "bg-green-50 text-green-700 ring-green-200",
    dot: "bg-green-500",
  },
  unpaid: {
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-500",
  },
  pending: {
    badge: "bg-yellow-50 text-yellow-700 ring-yellow-200",
    dot: "bg-yellow-500",
  },
  failed: {
    badge: "bg-red-50 text-red-700 ring-red-200",
    dot: "bg-red-500",
  },
  refunded: {
    badge: "bg-gray-100 text-gray-600 ring-gray-200",
    dot: "bg-gray-400",
  },
};

interface PaymentStatusBadgeProps {
  status: string;
  className?: string;
}

export function PaymentStatusBadge({
  status,
  className,
}: PaymentStatusBadgeProps) {
  const normalized = status.trim().toLowerCase() || "unknown";
  const style = PAYMENT_STATUS_STYLES[normalized] ?? {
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
