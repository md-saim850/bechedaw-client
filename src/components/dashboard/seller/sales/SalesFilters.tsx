import { RotateCcw } from "lucide-react";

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
  SALES_SORT_OPTIONS,
} from "./sales-utils";
import { SalesSearch } from "./SalesSearch";
import type {
  SellerOrderStatusFilter,
  SellerPaymentStatusFilter,
  SellerSalesFilterValues,
  SellerSalesSort,
} from "./types";

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

interface SalesFiltersProps {
  filters: SellerSalesFilterValues;
  hasActiveFilters: boolean;
  onChange: (patch: Partial<SellerSalesFilterValues>) => void;
  onClear: () => void;
}

export function SalesFilters({
  filters,
  hasActiveFilters,
  onChange,
  onClear,
}: SalesFiltersProps) {
  return (
    <section
      aria-label="Search and filter sales"
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <div className="sm:col-span-2">
          <label htmlFor="seller-sales-search" className={labelClassName}>
            Search
          </label>
          <SalesSearch
            id="seller-sales-search"
            value={filters.search}
            onChange={(search) => onChange({ search })}
            className="mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="seller-sales-payment-status" className={labelClassName}>
            Payment Status
          </label>
          <Select
            value={filters.paymentStatus}
            onValueChange={(value) =>
              onChange({
                paymentStatus: value as SellerPaymentStatusFilter,
              })
            }
          >
            <SelectTrigger
              id="seller-sales-payment-status"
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
          <label htmlFor="seller-sales-order-status" className={labelClassName}>
            Order Status
          </label>
          <Select
            value={filters.orderStatus}
            onValueChange={(value) =>
              onChange({ orderStatus: value as SellerOrderStatusFilter })
            }
          >
            <SelectTrigger
              id="seller-sales-order-status"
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
          <label htmlFor="seller-sales-date" className={labelClassName}>
            Order Date
          </label>
          <Input
            id="seller-sales-date"
            type="date"
            value={filters.date}
            onChange={(event) => onChange({ date: event.target.value })}
            className="mt-1.5 h-10 border-gray-200 bg-white text-sm focus-visible:ring-leaf"
          />
        </div>

        <div>
          <label htmlFor="seller-sales-sort" className={labelClassName}>
            Sort By
          </label>
          <Select
            value={filters.sort}
            onValueChange={(value) =>
              onChange({ sort: value as SellerSalesSort })
            }
          >
            <SelectTrigger
              id="seller-sales-sort"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {SALES_SORT_OPTIONS.map((option) => (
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
          Search and filters update your sales automatically.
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
