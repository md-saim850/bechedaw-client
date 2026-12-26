import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PaymentResultStatus } from "@/types/payment";

const STATUS_STYLES: Record<string, { badge: string; dot: string }> = {
  paid: {
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  pending: {
    badge: "border-amber-200 bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  unpaid: {
    badge: "border-amber-200 bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  failed: {
    badge: "border-red-200 bg-red-50 text-red-700",
    dot: "bg-red-500",
  },
  refunded: {
    badge: "border-slate-200 bg-slate-100 text-slate-700",
    dot: "bg-slate-500",
  },
};

const STATUS_LABELS: Record<string, string> = {
  paid: "Paid",
  pending: "Pending",
  unpaid: "Unpaid",
  failed: "Failed",
  refunded: "Refunded",
};

interface PaymentStatusBadgeProps {
  status: PaymentResultStatus | string;
  label?: string;
  className?: string;
}

export function PaymentStatusBadge({
  status,
  label,
  className,
}: PaymentStatusBadgeProps) {
  const normalized = status.trim().toLowerCase() || "pending";
  const style = STATUS_STYLES[normalized] ?? {
    badge: "border-slate-200 bg-slate-100 text-slate-700",
    dot: "bg-slate-500",
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-none",
        style.badge,
        className,
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full", style.dot)}
        aria-hidden="true"
      />
      {label ?? STATUS_LABELS[normalized] ?? normalized}
    </Badge>
  );
}
