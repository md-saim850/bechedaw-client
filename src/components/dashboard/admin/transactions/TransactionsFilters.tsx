"use client";

import { PaymentFiltersBar } from "@/components/payments/PaymentFiltersBar";
import {
  TRANSACTION_PAYMENT_STATUS_OPTIONS,
  TRANSACTION_SORT_OPTIONS,
} from "./transaction-utils";
import type {
  AdminTransactionStatusFilter,
  AdminTransactionsFilterValues,
  AdminTransactionsSort,
} from "./types";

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
    <PaymentFiltersBar
      idPrefix="admin-transactions"
      ariaLabel="Search and filter payments"
      search={search}
      searchLabel="Search"
      searchPlaceholder="Transaction ID, order ID, buyer or seller..."
      status={filters.paymentStatus}
      statusOptions={TRANSACTION_PAYMENT_STATUS_OPTIONS}
      sort={filters.sort}
      sortOptions={TRANSACTION_SORT_OPTIONS}
      dateFrom={filters.dateFrom}
      dateTo={filters.dateTo}
      showDateRange
      helperText="Search matches transaction IDs, order IDs, buyers, sellers and products. Revenue counts only paid transactions matching these filters."
      hasActiveFilters={hasActiveFilters}
      disabled={disabled}
      onSearchChange={onSearchChange}
      onStatusChange={(value) =>
        onChange({ paymentStatus: value as AdminTransactionStatusFilter })
      }
      onSortChange={(value) =>
        onChange({ sort: value as AdminTransactionsSort })
      }
      onDateFromChange={(value) => onChange({ dateFrom: value })}
      onDateToChange={(value) => onChange({ dateTo: value })}
      onClear={onClear}
    />
  );
}
