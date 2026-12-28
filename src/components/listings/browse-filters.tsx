"use client";

import type { FormEvent } from "react";
import { MapPin, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PublicCategory } from "@/lib/home";
import {
  PUBLIC_LISTING_CONDITIONS,
  PUBLIC_LISTING_SORT_OPTIONS,
  type PublicListingSort,
} from "@/lib/listings";
import type { ListingCondition } from "@/types/listing";

export interface BrowseFilterValues {
  q: string;
  categoryId: string;
  category: string;
  condition: ListingCondition | "";
  location: string;
  minPrice: string;
  maxPrice: string;
  sellerId: string;
  sort: PublicListingSort;
}

interface BrowseFiltersProps {
  filters: BrowseFilterValues;
  categories: PublicCategory[];
  hasActiveFilters: boolean;
  priceRangeError: string | null;
  disabled?: boolean;
  onFilterChange: (patch: Partial<BrowseFilterValues>) => void;
  onSubmitSearch: () => void;
  onClear: () => void;
}

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

export function BrowseFilters({
  filters,
  categories,
  hasActiveFilters,
  priceRangeError,
  disabled = false,
  onFilterChange,
  onSubmitSearch,
  onClear,
}: BrowseFiltersProps) {
  function handleSearchFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmitSearch();
  }

  const matchedCategory = filters.categoryId
    ? categories.find((item) => item._id === filters.categoryId)
    : filters.category
      ? categories.find(
          (item) =>
            item.slug === filters.category ||
            item.name.toLowerCase() === filters.category.toLowerCase(),
        )
      : undefined;

  const selectedCategoryValue = matchedCategory
    ? `id:${matchedCategory._id}`
    : filters.categoryId
      ? `legacy:${filters.categoryId}`
      : filters.category
        ? `name:${filters.category}`
        : "all";

  const hasLegacyCategoryOnly =
    Boolean(filters.categoryId) && !matchedCategory;

  return (
    <section
      aria-label="Search and filter listings"
      className="space-y-4 rounded-2xl border border-black/5 bg-white p-4 shadow-soft sm:p-5"
    >
      <form
        onSubmit={handleSearchFormSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search
            size={17}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <Input
            type="search"
            value={filters.q}
            onChange={(event) => onFilterChange({ q: event.target.value })}
            placeholder="Search listings by title or description..."
            aria-label="Search listings"
            className="h-11 rounded-xl border-gray-200 bg-white pl-10 pr-9 text-sm text-ink placeholder:text-gray-400 focus-visible:ring-leaf"
          />
          {filters.q && (
            <button
              type="button"
              onClick={() => onFilterChange({ q: "" })}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 sm:w-60">
          <Select
            value={filters.sort}
            onValueChange={(value) =>
              onFilterChange({ sort: value as PublicListingSort })
            }
            disabled={disabled}
          >
            <SelectTrigger
              id="browse-sort"
              aria-label="Sort listings"
              className="h-11 rounded-xl border-gray-200 bg-white text-sm font-medium text-ink focus:ring-leaf"
            >
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-ink">
              {PUBLIC_LISTING_SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="submit"
            className="h-11 shrink-0 rounded-xl bg-leaf px-4 text-sm font-semibold text-white hover:bg-leaf/90 sm:hidden"
          >
            Search
          </Button>
        </div>
      </form>

      <div className="border-t border-gray-100 pt-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <SlidersHorizontal size={13} className="text-leaf" />
            Filters
          </span>

          <div className="flex items-center gap-3">
            {filters.sellerId && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-leaf">
                Filtered by seller
                <button
                  type="button"
                  onClick={() => onFilterChange({ sellerId: "" })}
                  aria-label="Remove seller filter"
                  className="rounded-full p-0.5 hover:bg-leaf/15"
                >
                  <X size={12} />
                </button>
              </span>
            )}

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClear}
              disabled={!hasActiveFilters}
              className="h-8 px-2.5 text-xs font-semibold text-gray-500 hover:bg-mint hover:text-leaf disabled:opacity-40"
            >
              <RotateCcw size={13} />
              Clear all
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="browse-category" className={labelClassName}>
              Category
            </label>
            <Select
              value={selectedCategoryValue}
              onValueChange={(value) => {
                if (value === "all") {
                  onFilterChange({ categoryId: "", category: "" });
                } else if (value.startsWith("id:")) {
                  const category = categories.find(
                    (item) => item._id === value.slice(3),
                  );
                  if (category) {
                    onFilterChange({
                      categoryId: "",
                      category: category.slug || category.name,
                    });
                  }
                } else if (value.startsWith("legacy:")) {
                  onFilterChange({
                    categoryId: value.slice(7),
                    category: "",
                  });
                } else if (value.startsWith("name:")) {
                  onFilterChange({
                    categoryId: "",
                    category: value.slice(5),
                  });
                }
              }}
              disabled={disabled}
            >
              <SelectTrigger
                id="browse-category"
                className="mt-1.5 h-10 rounded-xl border-gray-200 bg-white text-sm text-ink focus:ring-leaf"
              >
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent className="border-gray-200 bg-white text-ink">
                <SelectItem value="all">All categories</SelectItem>
                {hasLegacyCategoryOnly && (
                  <SelectItem value={`legacy:${filters.categoryId}`}>
                    {filters.category || filters.categoryId}
                  </SelectItem>
                )}
                {!filters.categoryId &&
                  filters.category &&
                  !matchedCategory && (
                    <SelectItem value={`name:${filters.category}`}>
                      {filters.category}
                    </SelectItem>
                  )}
                {categories.map((cat) => (
                  <SelectItem key={cat._id} value={`id:${cat._id}`}>
                    {cat.name}
                    {typeof cat.listingCount === "number"
                      ? ` (${cat.listingCount})`
                      : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="browse-condition" className={labelClassName}>
              Condition
            </label>
            <Select
              value={filters.condition || "all"}
              onValueChange={(value) =>
                onFilterChange({
                  condition:
                    value === "all" ? "" : (value as ListingCondition),
                })
              }
              disabled={disabled}
            >
              <SelectTrigger
                id="browse-condition"
                className="mt-1.5 h-10 rounded-xl border-gray-200 bg-white text-sm text-ink focus:ring-leaf"
              >
                <SelectValue placeholder="All conditions" />
              </SelectTrigger>
              <SelectContent className="border-gray-200 bg-white text-ink">
                <SelectItem value="all">All conditions</SelectItem>
                {PUBLIC_LISTING_CONDITIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="browse-min-price" className={labelClassName}>
              Min Price (৳)
            </label>
            <Input
              id="browse-min-price"
              type="number"
              min={0}
              step="any"
              inputMode="numeric"
              value={filters.minPrice}
              onChange={(event) =>
                onFilterChange({ minPrice: event.target.value })
              }
              placeholder="0"
              className="mt-1.5 h-10 rounded-xl border-gray-200 bg-white text-sm text-ink placeholder:text-gray-400 focus-visible:ring-leaf"
            />
          </div>

          <div>
            <label htmlFor="browse-max-price" className={labelClassName}>
              Max Price (৳)
            </label>
            <Input
              id="browse-max-price"
              type="number"
              min={0}
              step="any"
              inputMode="numeric"
              value={filters.maxPrice}
              onChange={(event) =>
                onFilterChange({ maxPrice: event.target.value })
              }
              placeholder="Any"
              className="mt-1.5 h-10 rounded-xl border-gray-200 bg-white text-sm text-ink placeholder:text-gray-400 focus-visible:ring-leaf"
            />
          </div>

          <div>
            <label htmlFor="browse-location" className={labelClassName}>
              Location
            </label>
            <div className="relative mt-1.5">
              <MapPin
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <Input
                id="browse-location"
                type="text"
                value={filters.location}
                onChange={(event) =>
                  onFilterChange({ location: event.target.value })
                }
                placeholder="City or area..."
                className="h-10 rounded-xl border-gray-200 bg-white pl-8 pr-8 text-sm text-ink placeholder:text-gray-400 focus-visible:ring-leaf"
              />
              {filters.location && (
                <button
                  type="button"
                  onClick={() => onFilterChange({ location: "" })}
                  aria-label="Clear location filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>
        </div>

        {priceRangeError && (
          <p role="alert" className="mt-2.5 text-xs font-medium text-red-600">
            {priceRangeError}
          </p>
        )}
      </div>
    </section>
  );
}
