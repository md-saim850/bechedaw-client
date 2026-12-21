import { cn } from "@/lib/utils";
import { formatStatusLabel } from "./listing-utils";
import type { SellerListingStatus } from "./types";

const STATUS_STYLES: Record<
  SellerListingStatus,
  { badge: string; dot: string }
> = {
  pending: {
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-500",
  },
  approved: {
    badge: "bg-green-50 text-green-700 ring-green-200",
    dot: "bg-green-500",
  },
  rejected: {
    badge: "bg-red-50 text-red-700 ring-red-200",
    dot: "bg-red-500",
  },
  active: {
    badge: "bg-mint text-leaf ring-green-200",
    dot: "bg-leaf",
  },
  sold: {
    badge: "bg-blue-50 text-blue-700 ring-blue-200",
    dot: "bg-blue-500",
  },
  reserved: {
    badge: "bg-purple-50 text-purple-700 ring-purple-200",
    dot: "bg-purple-500",
  },
};

interface ListingStatusBadgeProps {
  status: SellerListingStatus;
  className?: string;
}

export function ListingStatusBadge({
  status,
  className,
}: ListingStatusBadgeProps) {
  const style = STATUS_STYLES[status] ?? {
    badge: "bg-gray-100 text-gray-600 ring-gray-200",
    dot: "bg-gray-400",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        style.badge,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
      {formatStatusLabel(status)}
    </span>
  );
}
