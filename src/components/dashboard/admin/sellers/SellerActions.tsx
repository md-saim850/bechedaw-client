"use client";

import {
  Ban,
  CheckCircle2,
  Eye,
  PauseCircle,
  PlayCircle,
  ShieldCheck,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AdminSeller, AdminSellerAction } from "./types";

interface ActionConfig {
  action: AdminSellerAction;
  label: string;
  title: string;
  icon: LucideIcon;
  className: string;
}

interface SellerActionsProps {
  seller: Pick<
    AdminSeller,
    | "_id"
    | "sellerStatus"
    | "isBanned"
    | "hasApplication"
    | "applicationStatus"
  >;
  disabled?: boolean;
  showLabels?: boolean;
  onView?: () => void;
  onAction?: (action: AdminSellerAction) => void;
}

function getSellerActions(
  seller: Pick<
    AdminSeller,
    "sellerStatus" | "isBanned" | "hasApplication" | "applicationStatus"
  >,
): ActionConfig[] {
  const actions: ActionConfig[] = [];
  const status = seller.sellerStatus;

  if (status === "pending") {
    actions.push({
      action: "approve",
      label: "Approve",
      title: "Approve seller",
      icon: CheckCircle2,
      className:
        "border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800",
    });

    if (
      seller.hasApplication &&
      seller.applicationStatus === "pending"
    ) {
      actions.push({
        action: "reject",
        label: "Reject",
        title: "Reject seller application",
        icon: XCircle,
        className:
          "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700",
      });
    }

    return actions;
  }

  if (status === "approved") {
    if (seller.isBanned) {
      actions.push({
        action: "unban",
        label: "Unban",
        title: "Unban seller",
        icon: ShieldCheck,
        className:
          "border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800",
      });
      return actions;
    }

    actions.push(
      {
        action: "suspend",
        label: "Suspend",
        title: "Suspend seller",
        icon: PauseCircle,
        className:
          "border-orange-200 text-orange-600 hover:bg-orange-50 hover:text-orange-700",
      },
      {
        action: "ban",
        label: "Ban",
        title: "Ban seller",
        icon: Ban,
        className:
          "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700",
      },
    );
    return actions;
  }

  if (status === "suspended") {
    if (seller.isBanned) {
      actions.push({
        action: "unban",
        label: "Unban",
        title: "Unban seller",
        icon: ShieldCheck,
        className:
          "border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800",
      });
      return actions;
    }

    actions.push(
      {
        action: "reinstate",
        label: "Reinstate",
        title: "Reinstate seller",
        icon: PlayCircle,
        className:
          "border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800",
      },
      {
        action: "ban",
        label: "Ban",
        title: "Ban seller",
        icon: Ban,
        className:
          "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700",
      },
    );
  }

  return actions;
}

export function SellerActions({
  seller,
  disabled = false,
  showLabels = false,
  onView,
  onAction,
}: SellerActionsProps) {
  const actions = getSellerActions(seller);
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
          title="View seller details"
          aria-label="View seller details"
          className={cn(
            buttonClass,
            "border-gray-200 text-gray-600 hover:border-leaf hover:text-leaf",
          )}
        >
          <Eye size={iconSize} />
          {showLabels ? "View Details" : null}
        </Button>
      ) : null}

      {onAction
        ? actions.map(({ action, label, title, icon: Icon, className }) => (
            <Button
              key={action}
              type="button"
              variant="outline"
              size={showLabels ? "sm" : "icon"}
              onClick={() => onAction(action)}
              disabled={disabled}
              title={title}
              aria-label={title}
              className={cn(buttonClass, className)}
            >
              <Icon size={iconSize} />
              {showLabels ? label : null}
            </Button>
          ))
        : null}
    </div>
  );
}
