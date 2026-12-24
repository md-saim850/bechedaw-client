import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCategoryLabel } from "@/components/dashboard/seller/listings/listing-utils";
import { cn } from "@/lib/utils";
import type {
  AdminListingFilterValues,
  AdminListingSort,
  AdminListingStatusFilter,
} from "./types";

const STATUS_FILTERS: Array<{
  value: AdminListingStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "active", label: "Active" },
  { value: "sold", label: "Sold" },
  { value: "reserved", label: "Reserved" },
];

const SORT_OPTIONS: Array<{ value: AdminListingSort; label: string }> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

interface ListingsFiltersProps {
  filters: AdminListingFilterValues;
  categories: string[];
  hasActiveFilters: boolean;
  disabled?: boolean;
  onChange: (patch: Partial<AdminListingFilterValues>) => void;
  onClear: () => void;
}

export function ListingsFilters({
  filters,
  categories,
  hasActiveFilters,
  disabled = false,
  onChange,
  onClear,
}: ListingsFiltersProps) {
  return (
    <section
      aria-label="Listing filters"
      className="space-y-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
    >
      <div
        role="group"
        aria-label="Filter listings by status"
        className="flex flex-wrap items-center gap-1.5"
      >
        {STATUS_FILTERS.map((filter) => {
          const active = filters.status === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => onChange({ status: filter.value })}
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

      <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:flex-wrap sm:items-end">
        <div className="w-full sm:w-56">
          <label htmlFor="admin-listings-category" className={labelClassName}>
            Category
          </label>
          <Select
            value={filters.categoryId || "all"}
            onValueChange={(value) =>
              onChange({ categoryId: value === "all" ? "" : value })
            }
            disabled={disabled}
          >
            <SelectTrigger
              id="admin-listings-category"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {formatCategoryLabel(category)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="w-full sm:w-56">
          <label htmlFor="admin-listings-sort" className={labelClassName}>
            Sort by
          </label>
          <Select
            value={filters.sort}
            onValueChange={(value) =>
              onChange({ sort: value as AdminListingSort })
            }
            disabled={disabled}
          >
            <SelectTrigger
              id="admin-listings-sort"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={onClear}
          disabled={!hasActiveFilters || disabled}
          className="w-fit px-2 text-xs font-medium text-gray-500 hover:bg-green-50 hover:text-leaf disabled:opacity-40 sm:ml-auto"
        >
          <RotateCcw size={14} />
          Clear all filters
        </Button>
      </div>
    </section>
  );
}
