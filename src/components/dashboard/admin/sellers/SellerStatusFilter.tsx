"use client";

import { cn } from "@/lib/utils";
import type { AdminSellerStatusFilter } from "./types";

export const SELLER_STATUS_FILTERS: Array<{
  value: AdminSellerStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "suspended", label: "Suspended" },
];

interface SellerStatusFilterProps {
  value: AdminSellerStatusFilter;
  onChange: (value: AdminSellerStatusFilter) => void;
  disabled?: boolean;
  className?: string;
}

export function SellerStatusFilter({
  value,
  onChange,
  disabled = false,
  className,
}: SellerStatusFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter sellers by status"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      {SELLER_STATUS_FILTERS.map((filter) => {
        const active = value === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            disabled={disabled}
            aria-pressed={active}
            className={cn(
              "h-9 rounded-lg border px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
              active
                ? "border-leaf bg-leaf text-white shadow-sm"
                : "border-gray-200 bg-white text-gray-600 hover:border-leaf hover:text-leaf",
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
