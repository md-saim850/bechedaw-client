import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const roleStyles: Record<string, string> = {
  admin: "bg-purple-50 text-purple-700 border-purple-100",
  seller: "bg-mint text-leaf border-green-100",
  user: "bg-blue-50 text-blue-700 border-blue-100",
};

const sellerStatusStyles: Record<string, string> = {
  approved: "bg-green-50 text-green-700 border-green-100",
  pending: "bg-amber-50 text-amber-700 border-amber-100",
  rejected: "bg-red-50 text-red-700 border-red-100",
  none: "bg-gray-100 text-gray-600 border-gray-200",
};

export function UserRoleBadge({ role }: { role: string }) {
  const normalized = role.toLowerCase() || "user";
  const label =
    normalized === "admin"
      ? "Admin"
      : normalized === "seller"
        ? "Seller"
        : "User";

  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold",
        roleStyles[normalized] ?? roleStyles.user,
      )}
    >
      {label}
    </Badge>
  );
}

export function SellerStatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase() || "none";
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        sellerStatusStyles[normalized] ??
          "bg-gray-100 text-gray-600 border-gray-200",
      )}
    >
      {normalized}
    </Badge>
  );
}

export function AccountStatusBadge({ isBanned }: { isBanned: boolean }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold",
        isBanned
          ? "bg-red-50 text-red-700 border-red-100"
          : "bg-green-50 text-green-700 border-green-100",
      )}
    >
      {isBanned ? "Banned" : "Active"}
    </Badge>
  );
}
