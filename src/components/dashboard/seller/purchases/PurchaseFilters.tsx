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
import {
  ORDER_STATUS_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
  PURCHASES_SORT_OPTIONS,
} from "./purchase-utils";
import type {
  PurchaseOrderStatusFilter,
  PurchasePaymentStatusFilter,
  PurchasesSort,
  SellerPurchasesFilterValues,
} from "./types";

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

interface PurchaseFiltersProps {
  filters: SellerPurchasesFilterValues;
  hasActiveFilters: boolean;
  onChange: (patch: Partial<SellerPurchasesFilterValues>) => void;
  onClear: () => void;
}

export function PurchaseFilters({
  filters,
  hasActiveFilters,
  onChange,
  onClear,
}: PurchaseFiltersProps) {
  return (
    <section
      aria-label="Search and filter purchases"
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <div className="sm:col-span-2">
          <label htmlFor="seller-purchases-search" className={labelClassName}>
            Search
          </label>
          <div className="relative mt-1.5">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id="seller-purchases-search"
              type="search"
              value={filters.search}
              onChange={(event) => onChange({ search: event.target.value })}
              placeholder="Search by order ID or product name..."
              aria-label="Search purchases by order ID or product name"
              className="h-10 border-gray-200 bg-white pl-9 pr-9 text-sm focus-visible:ring-leaf [&::-webkit-search-cancel-button]:hidden"
            />
            {filters.search ? (
              <button
                type="button"
                onClick={() => onChange({ search: "" })}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="seller-purchases-payment-status"
            className={labelClassName}
          >
            Payment Status
          </label>
          <Select
            value={filters.paymentStatus}
            onValueChange={(value) =>
              onChange({
                paymentStatus: value as PurchasePaymentStatusFilter,
              })
            }
          >
            <SelectTrigger
              id="seller-purchases-payment-status"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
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
          <label
            htmlFor="seller-purchases-order-status"
            className={labelClassName}
          >
            Order Status
          </label>
          <Select
            value={filters.orderStatus}
            onValueChange={(value) =>
              onChange({ orderStatus: value as PurchaseOrderStatusFilter })
            }
          >
            <SelectTrigger
              id="seller-purchases-order-status"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="All order statuses" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {ORDER_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label htmlFor="seller-purchases-date" className={labelClassName}>
            Order Date
          </label>
          <Input
            id="seller-purchases-date"
            type="date"
            value={filters.date}
            onChange={(event) => onChange({ date: event.target.value })}
            className="mt-1.5 h-10 border-gray-200 bg-white text-sm focus-visible:ring-leaf"
          />
        </div>

        <div>
          <label htmlFor="seller-purchases-sort" className={labelClassName}>
            Sort By
          </label>
          <Select
            value={filters.sort}
            onValueChange={(value) =>
              onChange({ sort: value as PurchasesSort })
            }
          >
            <SelectTrigger
              id="seller-purchases-sort"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {PURCHASES_SORT_OPTIONS.map((option) => (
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
          Search and filters update your purchases automatically.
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
