"use client";

import { RotateCcw, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AdminReviewRatingFilter } from "./types";

const RATING_OPTIONS: Array<{
  value: AdminReviewRatingFilter;
  label: string;
}> = [
  { value: "all", label: "All ratings" },
  { value: "5", label: "5 stars" },
  { value: "4", label: "4 stars" },
  { value: "3", label: "3 stars" },
  { value: "2", label: "2 stars" },
  { value: "1", label: "1 star" },
];

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

interface ReviewsFiltersProps {
  search: string;
  rating: AdminReviewRatingFilter;
  hasActiveFilters: boolean;
  disabled?: boolean;
  onSearchChange: (value: string) => void;
  onRatingChange: (value: AdminReviewRatingFilter) => void;
  onClear: () => void;
}

export function ReviewsFilters({
  search,
  rating,
  hasActiveFilters,
  disabled = false,
  onSearchChange,
  onRatingChange,
  onClear,
}: ReviewsFiltersProps) {
  return (
    <section
      aria-label="Search and filter reviews"
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label htmlFor="admin-reviews-search" className={labelClassName}>
            Search
          </label>
          <div className="relative mt-1.5">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id="admin-reviews-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              disabled={disabled}
              placeholder="Reviewer, seller, listing, order or comment..."
              className="h-10 w-full border-gray-200 bg-white pl-9 pr-9 text-sm focus-visible:ring-leaf [&::-webkit-search-cancel-button]:hidden"
            />
            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                disabled={disabled}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="admin-reviews-rating" className={labelClassName}>
            Rating
          </label>
          <Select
            value={rating}
            onValueChange={(value) =>
              onRatingChange(value as AdminReviewRatingFilter)
            }
            disabled={disabled}
          >
            <SelectTrigger
              id="admin-reviews-rating"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="All ratings" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {RATING_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-end">
          <Button
            type="button"
            variant="ghost"
            onClick={onClear}
            disabled={!hasActiveFilters || disabled}
            className="h-10 w-fit px-2 text-xs font-medium text-gray-500 hover:bg-green-50 hover:text-leaf disabled:opacity-40"
          >
            <RotateCcw size={14} />
            Clear all filters
          </Button>
        </div>
      </div>

      <p className="mt-3 border-t border-gray-100 pt-3 text-xs text-gray-500">
        Search matches reviewer, seller, listing title, order number, review ID
        and review comment.
      </p>
    </section>
  );
}
