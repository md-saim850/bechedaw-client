import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LISTING_SORT_OPTIONS,
  LISTING_STATUS_OPTIONS,
  formatCategoryLabel,
} from "./listing-utils";
import { ListingSearch } from "./ListingSearch";
import type {
  SellerListingsFilterValues,
  SellerListingsSort,
  SellerListingStatusFilter,
} from "./types";

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

interface ListingFiltersProps {
  filters: SellerListingsFilterValues;
  categories: string[];
  hasActiveFilters: boolean;
  onChange: (patch: Partial<SellerListingsFilterValues>) => void;
  onClear: () => void;
}

export function ListingFilters({
  filters,
  categories,
  hasActiveFilters,
  onChange,
  onClear,
}: ListingFiltersProps) {
  return (
    <section
      aria-label="Search and filter listings"
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <div className="sm:col-span-2">
          <label
            htmlFor="seller-listings-search"
            className={labelClassName}
          >
            Search
          </label>
          <ListingSearch
            id="seller-listings-search"
            value={filters.search}
            onChange={(search) => onChange({ search })}
            className="mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="seller-listings-status" className={labelClassName}>
            Status
          </label>
          <Select
            value={filters.status}
            onValueChange={(value) =>
              onChange({ status: value as SellerListingStatusFilter })
            }
          >
            <SelectTrigger
              id="seller-listings-status"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {LISTING_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label htmlFor="seller-listings-category" className={labelClassName}>
            Category
          </label>
          <Select
            value={filters.categoryId || "all"}
            onValueChange={(value) =>
              onChange({ categoryId: value === "all" ? "" : value })
            }
          >
            <SelectTrigger
              id="seller-listings-category"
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

        <div>
          <label htmlFor="seller-listings-sort" className={labelClassName}>
            Sort by
          </label>
          <Select
            value={filters.sort}
            onValueChange={(value) =>
              onChange({ sort: value as SellerListingsSort })
            }
          >
            <SelectTrigger
              id="seller-listings-sort"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {LISTING_SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-gray-500">
          Search and filters update your listings automatically.
        </p>

        <Button
          type="button"
          variant="ghost"
          onClick={onClear}
          disabled={!hasActiveFilters}
          className="w-fit px-2 text-xs font-medium text-gray-500 hover:bg-green-50 hover:text-leaf disabled:opacity-40"
        >
          <RotateCcw size={14} />
          Clear all filters
        </Button>
      </div>
    </section>
  );
}
