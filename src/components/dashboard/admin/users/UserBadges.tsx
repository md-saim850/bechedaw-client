import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const roleStyles: Record<string, string> = {
  admin: "bg-purple-50 text-purple-700 border-purple-100",
  seller: "bg-mint text-leaf border-green-100",
  user: "bg-blue-50 text-blue-700 border-blue-100",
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
