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
import type {
  BuyerPaymentSort,
  BuyerPaymentStatusFilter,
} from "@/types/payment";

import {
  PAYMENT_SORT_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
} from "./payment-utils";
import type { PaymentsFilterValues } from "./types";

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

interface PaymentsFiltersProps {
  search: string;
  filters: PaymentsFilterValues;
  hasActiveFilters: boolean;
  disabled?: boolean;
  onSearchChange: (value: string) => void;
  onChange: (patch: Partial<PaymentsFilterValues>) => void;
  onClear: () => void;
}

export function PaymentsFilters({
  search,
  filters,
  hasActiveFilters,
  disabled = false,
  onSearchChange,
  onChange,
  onClear,
}: PaymentsFiltersProps) {
  return (
    <section
      aria-label="Search and filter payments"
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="sm:col-span-2">
          <label htmlFor="buyer-payments-search" className={labelClassName}>
            Search payments
          </label>
          <div className="relative mt-1.5">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id="buyer-payments-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              disabled={disabled}
              placeholder="Search by transaction ID, order ID or product..."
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
          <label htmlFor="buyer-payments-status" className={labelClassName}>
            Payment status
          </label>
          <Select
            value={filters.status}
            onValueChange={(value) =>
              onChange({
                status: value as BuyerPaymentStatusFilter,
              })
            }
            disabled={disabled}
          >
            <SelectTrigger
              id="buyer-payments-status"
              className="mt-1.5 h-10 w-full border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="All payment statuses" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {PAYMENT_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label htmlFor="buyer-payments-sort" className={labelClassName}>
            Sort by
          </label>
          <Select
            value={filters.sort}
            onValueChange={(value) =>
              onChange({ sort: value as BuyerPaymentSort })
            }
            disabled={disabled}
          >
            <SelectTrigger
              id="buyer-payments-sort"
              className="mt-1.5 h-10 w-full border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {PAYMENT_SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-gray-500">
          <SlidersHorizontal
            size={14}
            className="mt-0.5 shrink-0 text-gray-400"
            aria-hidden="true"
          />
          Search matches transaction IDs, order IDs, products and payment
          methods. Only your own payment records are shown.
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
