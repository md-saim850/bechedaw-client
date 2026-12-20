"use client";

import { RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { WishlistFilterValues, WishlistSort } from "./types";
import { formatCategoryLabel } from "./wishlist-utils";

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

const SORT_OPTIONS: Array<{ value: WishlistSort; label: string }> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
];

interface WishlistFiltersProps {
  filters: WishlistFilterValues;
  categories: string[];
  resultCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onChange: (patch: Partial<WishlistFilterValues>) => void;
  onClear: () => void;
}

export function WishlistFilters({
  filters,
  categories,
  resultCount,
  totalCount,
  hasActiveFilters,
  onChange,
  onClear,
}: WishlistFiltersProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <div className="sm:col-span-2 xl:col-span-1">
          <label htmlFor="wishlist-search" className={labelClassName}>
            Search
          </label>
          <div className="relative mt-1.5">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id="wishlist-search"
              type="search"
              value={filters.search}
              onChange={(event) => onChange({ search: event.target.value })}
              placeholder="Search by product title"
              className="h-10 border-gray-200 bg-white pl-9 text-sm focus-visible:ring-leaf"
            />
          </div>
        </div>

        <div>
          <label htmlFor="wishlist-category" className={labelClassName}>
            Category
          </label>
          <Select
            value={filters.category || "all"}
            onValueChange={(value) =>
              onChange({ category: value === "all" ? "" : value })
            }
          >
            <SelectTrigger
              id="wishlist-category"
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
          <label htmlFor="wishlist-min-price" className={labelClassName}>
            Min price (৳)
          </label>
          <Input
            id="wishlist-min-price"
            type="number"
            min={0}
            inputMode="numeric"
            value={filters.minPrice}
            onChange={(event) => onChange({ minPrice: event.target.value })}
            placeholder="0"
            className="mt-1.5 h-10 border-gray-200 bg-white text-sm focus-visible:ring-leaf"
          />
        </div>

        <div>
          <label htmlFor="wishlist-max-price" className={labelClassName}>
            Max price (৳)
          </label>
          <Input
            id="wishlist-max-price"
            type="number"
            min={0}
            inputMode="numeric"
            value={filters.maxPrice}
            onChange={(event) => onChange({ maxPrice: event.target.value })}
            placeholder="Any"
            className="mt-1.5 h-10 border-gray-200 bg-white text-sm focus-visible:ring-leaf"
          />
        </div>

        <div>
          <label htmlFor="wishlist-sort" className={labelClassName}>
            Sort by
          </label>
          <Select
            value={filters.sort}
            onValueChange={(value) =>
              onChange({ sort: value as WishlistSort })
            }
          >
            <SelectTrigger
              id="wishlist-sort"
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
      </div>

      <div className="mt-4 flex flex-col gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-700">{resultCount}</span> of{" "}
          <span className="font-semibold text-gray-700">{totalCount}</span>{" "}
          saved {totalCount === 1 ? "item" : "items"}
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
    </div>
  );
}
