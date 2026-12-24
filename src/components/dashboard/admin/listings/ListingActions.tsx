"use client";

import {
  CheckCircle2,
  Eye,
  Star,
  StarOff,
  Trash2,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AdminListing, AdminListingAction } from "./types";

interface ActionConfig {
  action: AdminListingAction;
  label: string;
  title: string;
  icon: LucideIcon;
  className: string;
}

interface ListingActionsProps {
  listing: Pick<AdminListing, "status" | "isFeatured" | "isActive">;
  disabled?: boolean;
  showLabels?: boolean;
  onView?: () => void;
  onAction?: (action: AdminListingAction) => void;
}

function getListingActions(
  listing: Pick<AdminListing, "status" | "isFeatured" | "isActive">,
): ActionConfig[] {
  const actions: ActionConfig[] = [];
  const status = listing.status;

  if (status === "pending") {
    actions.push(
      {
        action: "approve",
        label: "Approve",
        title: "Approve listing",
        icon: CheckCircle2,
        className:
          "border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800",
      },
      {
        action: "reject",
        label: "Reject",
        title: "Reject listing",
        icon: XCircle,
        className:
          "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700",
      },
    );
  }

  if (status === "approved" || status === "active") {
    if (listing.isFeatured) {
      actions.push({
        action: "unfeature",
        label: "Unfeature",
        title: "Remove featured status",
        icon: StarOff,
        className:
          "border-amber-200 text-amber-700 hover:bg-amber-50 hover:text-amber-800",
      });
    } else if (listing.isActive) {
      actions.push({
        action: "feature",
        label: "Feature",
        title: "Feature listing",
        icon: Star,
        className:
          "border-amber-200 text-amber-700 hover:bg-amber-50 hover:text-amber-800",
      });
    }
  }

  actions.push({
    action: "remove",
    label: "Remove",
    title: "Remove listing",
    icon: Trash2,
    className:
      "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700",
  });

  return actions;
}

export function ListingActions({
  listing,
  disabled = false,
  showLabels = false,
  onView,
  onAction,
}: ListingActionsProps) {
  const actions = getListingActions(listing);
  const buttonClass = showLabels ? "rounded-xl" : "h-8 w-8 rounded-lg";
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
          title="View listing details"
          aria-label="View listing details"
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
