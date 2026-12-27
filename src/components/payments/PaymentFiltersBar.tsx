"use client";

import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

export interface PaymentFilterOption {
  value: string;
  label: string;
}

interface PaymentFiltersBarProps {
  idPrefix: string;
  ariaLabel: string;
  search: string;
  searchLabel?: string;
  searchPlaceholder?: string;
  status: string;
  statusOptions: PaymentFilterOption[];
  sort?: string;
  sortOptions?: PaymentFilterOption[];
  dateFrom?: string;
  dateTo?: string;
  showDateRange?: boolean;
  helperText?: string;
  hasActiveFilters: boolean;
  disabled?: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSortChange?: (value: string) => void;
  onDateFromChange?: (value: string) => void;
  onDateToChange?: (value: string) => void;
  onClear: () => void;
}

export function PaymentFiltersBar({
  idPrefix,
  ariaLabel,
  search,
  searchLabel = "Search",
  searchPlaceholder = "Search by transaction ID or order ID...",
  status,
  statusOptions,
  sort,
  sortOptions,
  dateFrom = "",
  dateTo = "",
  showDateRange = false,
  helperText,
  hasActiveFilters,
  disabled = false,
  onSearchChange,
  onStatusChange,
  onSortChange,
  onDateFromChange,
  onDateToChange,
  onClear,
}: PaymentFiltersBarProps) {
  const hasSort = Boolean(sortOptions && sort !== undefined && onSortChange);
  const gridColsClass = showDateRange
    ? hasSort
      ? "sm:grid-cols-2 xl:grid-cols-6"
      : "sm:grid-cols-2 xl:grid-cols-5"
    : hasSort
      ? "sm:grid-cols-2 xl:grid-cols-4"
      : "sm:grid-cols-2 xl:grid-cols-3";

  return (
    <section
      aria-label={ariaLabel}
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className={cn("grid gap-3", gridColsClass)}>
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-search`} className={labelClassName}>
            {searchLabel}
          </label>
          <div className="relative mt-1.5">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id={`${idPrefix}-search`}
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              disabled={disabled}
              placeholder={searchPlaceholder}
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
          <label htmlFor={`${idPrefix}-status`} className={labelClassName}>
            Payment Status
          </label>
          <Select
            value={status}
            onValueChange={onStatusChange}
            disabled={disabled}
          >
            <SelectTrigger
              id={`${idPrefix}-status`}
              className="mt-1.5 h-10 w-full border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="All payment statuses" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {showDateRange ? (
          <>
            <div>
              <label
                htmlFor={`${idPrefix}-date-from`}
                className={labelClassName}
              >
                From Date
              </label>
              <Input
                id={`${idPrefix}-date-from`}
                type="date"
                value={dateFrom}
                max={dateTo || undefined}
                onChange={(event) => onDateFromChange?.(event.target.value)}
                disabled={disabled}
                className="mt-1.5 h-10 border-gray-200 bg-white text-sm focus-visible:ring-leaf"
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-date-to`}
                className={labelClassName}
              >
                To Date
              </label>
              <Input
                id={`${idPrefix}-date-to`}
                type="date"
                value={dateTo}
                min={dateFrom || undefined}
                onChange={(event) => onDateToChange?.(event.target.value)}
                disabled={disabled}
                className="mt-1.5 h-10 border-gray-200 bg-white text-sm focus-visible:ring-leaf"
              />
            </div>
          </>
        ) : null}

        {hasSort ? (
          <div>
            <label htmlFor={`${idPrefix}-sort`} className={labelClassName}>
              Sort By
            </label>
            <Select
              value={sort}
              onValueChange={onSortChange}
              disabled={disabled}
            >
              <SelectTrigger
                id={`${idPrefix}-sort`}
                className="mt-1.5 h-10 w-full border-gray-200 bg-white text-sm"
              >
                <SelectValue placeholder="Newest first" />
              </SelectTrigger>
              <SelectContent className="border-gray-200 bg-white text-gray-900">
                {sortOptions!.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-gray-500">
          <SlidersHorizontal
            size={14}
            className="mt-0.5 shrink-0 text-gray-400"
            aria-hidden="true"
          />
          {helperText ??
            "Search and filter payment records by transaction ID, status, or date."}
        </p>

        <Button
          type="button"
          variant="ghost"
          onClick={onClear}
          disabled={!hasActiveFilters || disabled}
          className="w-fit shrink-0 px-2 text-xs font-medium text-gray-500 hover:bg-green-50 hover:text-leaf disabled:opacity-40"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Clear all filters
        </Button>
      </div>
    </section>
  );
}
