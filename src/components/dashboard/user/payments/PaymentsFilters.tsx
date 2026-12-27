"use client";

import { PaymentFiltersBar } from "@/components/payments/PaymentFiltersBar";
import type {
  BuyerPaymentSort,
  BuyerPaymentStatusFilter,
} from "@/types/payment";

import {
  PAYMENT_SORT_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
} from "./payment-utils";
import type { PaymentsFilterValues } from "./types";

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
    <PaymentFiltersBar
      idPrefix="buyer-payments"
      ariaLabel="Search and filter payments"
      search={search}
      searchLabel="Search payments"
      searchPlaceholder="Search by transaction ID, order ID or product..."
      status={filters.status}
      statusOptions={PAYMENT_STATUS_OPTIONS}
      sort={filters.sort}
      sortOptions={PAYMENT_SORT_OPTIONS}
      helperText="Search matches transaction IDs, order IDs, products and payment methods. Only your own payment records are shown."
      hasActiveFilters={hasActiveFilters}
      disabled={disabled}
      onSearchChange={onSearchChange}
      onStatusChange={(value) =>
        onChange({ status: value as BuyerPaymentStatusFilter })
      }
      onSortChange={(value) => onChange({ sort: value as BuyerPaymentSort })}
      onClear={onClear}
    />
  );
}
