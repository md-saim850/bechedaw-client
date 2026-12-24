import Image from "next/image";
import { UserRound } from "lucide-react";

import { formatDashboardDate } from "@/components/dashboard/seller/dashboard-format";
import { cn } from "@/lib/utils";
import { UserActions } from "./UserActions";
import {
  AccountStatusBadge,
  SellerStatusBadge,
  UserRoleBadge,
} from "./UserBadges";
import type { AdminUser } from "./types";

interface UsersTableProps {
  users: AdminUser[];
  currentUserId?: string;
  disabled?: boolean;
  onView: (user: AdminUser) => void;
  onToggleBan: (user: AdminUser) => void;
  onPromote: (user: AdminUser) => void;
}

export function UsersTable({
  users,
  currentUserId,
  disabled = false,
  onView,
  onToggleBan,
  onPromote,
}: UsersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] text-left">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th className="rounded-l-xl px-4 py-3">User</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Seller Status</th>
            <th className="px-4 py-3">Account</th>
            <th className="px-4 py-3">Joined</th>
            <th className="rounded-r-xl px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => {
            const displayName = user.name || "Unnamed user";
            const initial = displayName.charAt(0).toUpperCase();
            const isSelf = Boolean(currentUserId) && currentUserId === user._id;

            return (
              <tr
                key={user._id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-mint text-sm font-bold text-leaf">
                      {user.image ? (
                        <Image
                          src={user.image}
                          alt={displayName}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        initial || <UserRound size={17} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                        <span className="max-w-48 truncate">{displayName}</span>
                        {isSelf ? (
                          <span className="rounded-full bg-leaf/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-leaf">
                            You
                          </span>
                        ) : null}
                      </p>
                      <p className="mt-0.5 max-w-56 truncate text-xs text-gray-500">
                        {user.email || "No email"}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <UserRoleBadge role={user.role} />
                </td>

                <td className="px-4 py-4">
                  <SellerStatusBadge status={user.sellerStatus} />
                </td>

                <td className="px-4 py-4">
                  <AccountStatusBadge isBanned={user.isBanned} />
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                  {formatDashboardDate(user.createdAt)}
                </td>

                <td className={cn("px-4 py-4", "text-right")}>
                  <div className="flex justify-end">
                    <UserActions
                      user={user}
                      currentUserId={currentUserId}
                      disabled={disabled}
                      onView={() => onView(user)}
                      onToggleBan={() => onToggleBan(user)}
                      onPromote={() => onPromote(user)}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
