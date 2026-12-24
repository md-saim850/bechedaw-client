import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const sellerStatusStyles: Record<string, string> = {
  pending: "border-amber-100 bg-amber-50 text-amber-700",
  approved: "border-green-100 bg-green-50 text-green-700",
  rejected: "border-red-100 bg-red-50 text-red-700",
  suspended: "border-orange-100 bg-orange-50 text-orange-700",
  none: "border-gray-200 bg-gray-100 text-gray-600",
};

const sellerStatusLabels: Record<string, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  suspended: "Suspended",
  none: "Not a seller",
};

export function formatSellerStatusLabel(status: string): string {
  const normalized = status.trim().toLowerCase();
  if (!normalized) return "Unknown";
  if (sellerStatusLabels[normalized]) return sellerStatusLabels[normalized];
  return normalized
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function SellerStatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const normalized = status.trim().toLowerCase() || "pending";
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold",
        sellerStatusStyles[normalized] ??
          "border-gray-200 bg-gray-100 text-gray-600",
        className,
      )}
    >
      {formatSellerStatusLabel(normalized)}
    </Badge>
  );
}

export function SellerAccountStatusBadge({
  isBanned,
  className,
}: {
  isBanned: boolean;
  className?: string;
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold",
        isBanned
          ? "border-red-100 bg-red-50 text-red-700"
          : "border-green-100 bg-green-50 text-green-700",
        className,
      )}
    >
      {isBanned ? "Banned" : "Active"}
    </Badge>
  );
}
