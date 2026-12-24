"use client";

import {
  Ban,
  Eye,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AdminUser } from "./types";

interface UserActionsProps {
  user: Pick<AdminUser, "_id" | "role" | "isBanned">;
  currentUserId?: string;
  disabled?: boolean;
  showLabels?: boolean;
  onView?: () => void;
  onToggleBan?: () => void;
  onPromote?: () => void;
}

export function UserActions({
  user,
  currentUserId,
  disabled = false,
  showLabels = false,
  onView,
  onToggleBan,
  onPromote,
}: UserActionsProps) {
  const isSelf = !currentUserId || currentUserId === user._id;
  const isAdmin = user.role === "admin";
  const canModerate = !isSelf && !isAdmin;
  const canPromote =
    canModerate && user.role === "user" && !user.isBanned;
  const buttonClass = showLabels
    ? "rounded-xl"
    : "h-8 w-8 rounded-lg";
  const iconSize = showLabels ? 15 : 14;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center",
        showLabels ? "gap-2" : "gap-1.5",
      )}
    >
      {onView ? (
        <Button
          type="button"
          variant="outline"
          size={showLabels ? "sm" : "icon"}
          onClick={onView}
          disabled={disabled}
          title="View user details"
          aria-label="View user details"
          className={cn(
            buttonClass,
            "border-gray-200 text-gray-600 hover:border-leaf hover:text-leaf",
          )}
        >
          <Eye size={iconSize} />
          {showLabels ? "View Details" : null}
        </Button>
      ) : null}

      {canModerate && onToggleBan ? (
        <Button
          type="button"
          variant="outline"
          size={showLabels ? "sm" : "icon"}
          onClick={onToggleBan}
          disabled={disabled}
          title={user.isBanned ? "Unban user" : "Ban user"}
          aria-label={user.isBanned ? "Unban user" : "Ban user"}
          className={cn(
            buttonClass,
            user.isBanned
              ? "border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800"
              : "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700",
          )}
        >
          {user.isBanned ? (
            <ShieldCheck size={iconSize} />
          ) : (
            <Ban size={iconSize} />
          )}
          {showLabels ? (user.isBanned ? "Unban" : "Ban") : null}
        </Button>
      ) : null}

      {canPromote && onPromote ? (
        <Button
          type="button"
          variant="outline"
          size={showLabels ? "sm" : "icon"}
          onClick={onPromote}
          disabled={disabled}
          title="Promote to seller"
          aria-label="Promote to seller"
          className={cn(
            buttonClass,
            "border-green-200 text-leaf hover:bg-green-50 hover:text-leaf",
          )}
        >
          <UserCheck size={iconSize} />
          {showLabels ? "Promote" : null}
        </Button>
      ) : null}
    </div>
  );
}
