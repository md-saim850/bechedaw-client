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
import {
  TRANSACTION_PAYMENT_STATUS_OPTIONS,
  TRANSACTION_SORT_OPTIONS,
} from "./transaction-utils";
import type {
  AdminTransactionStatusFilter,
  AdminTransactionsFilterValues,
  AdminTransactionsSort,
} from "./types";

const labelClassName =
  "text-xs font-semibold uppercase tracking-wide text-gray-500";

interface TransactionsFiltersProps {
  search: string;
  filters: AdminTransactionsFilterValues;
  hasActiveFilters: boolean;
  disabled?: boolean;
  onSearchChange: (value: string) => void;
  onChange: (patch: Partial<AdminTransactionsFilterValues>) => void;
  onClear: () => void;
}

export function TransactionsFilters({
  search,
  filters,
  hasActiveFilters,
  disabled = false,
  onSearchChange,
  onChange,
  onClear,
}: TransactionsFiltersProps) {
  return (
    <section
      aria-label="Search and filter transactions"
      className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <div className="sm:col-span-2">
          <label
            htmlFor="admin-transactions-search"
            className={labelClassName}
          >
            Search
          </label>
          <div className="relative mt-1.5">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              id="admin-transactions-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              disabled={disabled}
              placeholder="Transaction ID, order ID, buyer or seller..."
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
          <label
            htmlFor="admin-transactions-payment-status"
            className={labelClassName}
          >
            Payment Status
          </label>
          <Select
            value={filters.paymentStatus}
            onValueChange={(value) =>
              onChange({
                paymentStatus: value as AdminTransactionStatusFilter,
              })
            }
            disabled={disabled}
          >
            <SelectTrigger
              id="admin-transactions-payment-status"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="All payment statuses" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {TRANSACTION_PAYMENT_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label
            htmlFor="admin-transactions-date-from"
            className={labelClassName}
          >
            From Date
          </label>
          <Input
            id="admin-transactions-date-from"
            type="date"
            value={filters.dateFrom}
            max={filters.dateTo || undefined}
            onChange={(event) => onChange({ dateFrom: event.target.value })}
            disabled={disabled}
            className="mt-1.5 h-10 border-gray-200 bg-white text-sm focus-visible:ring-leaf"
          />
        </div>

        <div>
          <label
            htmlFor="admin-transactions-date-to"
            className={labelClassName}
          >
            To Date
          </label>
          <Input
            id="admin-transactions-date-to"
            type="date"
            value={filters.dateTo}
            min={filters.dateFrom || undefined}
            onChange={(event) => onChange({ dateTo: event.target.value })}
            disabled={disabled}
            className="mt-1.5 h-10 border-gray-200 bg-white text-sm focus-visible:ring-leaf"
          />
        </div>

        <div>
          <label htmlFor="admin-transactions-sort" className={labelClassName}>
            Sort By
          </label>
          <Select
            value={filters.sort}
            onValueChange={(value) =>
              onChange({ sort: value as AdminTransactionsSort })
            }
            disabled={disabled}
          >
            <SelectTrigger
              id="admin-transactions-sort"
              className="mt-1.5 h-10 border-gray-200 bg-white text-sm"
            >
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent className="border-gray-200 bg-white text-gray-900">
              {TRANSACTION_SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-gray-500">
          Search matches transaction IDs, order IDs, buyers, sellers and
          products. Revenue counts only paid transactions matching these
          filters.
        </p>
        <Button
          type="button"
          variant="ghost"
          onClick={onClear}
          disabled={!hasActiveFilters || disabled}
          className="w-fit shrink-0 px-2 text-xs font-medium text-gray-500 hover:bg-green-50 hover:text-leaf disabled:opacity-40"
        >
          <RotateCcw size={14} />
          Clear all filters
        </Button>
      </div>
    </section>
  );
}
