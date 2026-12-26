import { formatPaymentAmount, formatPaymentDate } from "@/lib/payments";
import type {
  BuyerPaymentItem,
  BuyerPaymentSort,
  BuyerPaymentStatusFilter,
} from "@/types/payment";

import type { PaymentsFilterValues } from "./types";

export const DEFAULT_PAYMENT_FILTERS: PaymentsFilterValues = {
  status: "all",
  sort: "newest",
};

export const PAYMENT_STATUS_OPTIONS: Array<{
  value: BuyerPaymentStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All payment statuses" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

export const PAYMENT_SORT_OPTIONS: Array<{
  value: BuyerPaymentSort;
  label: string;
}> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export function formatPaymentMethod(method: string): string {
  const normalized = method.trim().toLowerCase();
  if (!normalized || normalized === "unknown") return "Unknown";
  if (normalized === "stripe") return "Stripe";
  return normalized
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getDisplayOrderId(
  payment: Pick<BuyerPaymentItem, "orderNumber" | "orderId">,
): string {
  const orderNumber = payment.orderNumber?.trim();
  if (orderNumber) {
    return orderNumber.startsWith("#") ? orderNumber : `#${orderNumber}`;
  }
  if (payment.orderId?.trim()) {
    return `#${payment.orderId.trim().slice(-8).toUpperCase()}`;
  }
  return "—";
}

export function formatPaymentDateLabel(value: string | null): string {
  return formatPaymentDate(value) ?? "—";
}

export function formatPaymentAmountLabel(
  amount: number,
  currency: string,
): string {
  return (
    formatPaymentAmount(Number.isFinite(amount) ? amount : null, currency) ??
    "—"
  );
}

export function hasActivePaymentFilters(
  filters: PaymentsFilterValues,
  search = "",
): boolean {
  return Boolean(
    search.trim() ||
      filters.status !== DEFAULT_PAYMENT_FILTERS.status ||
      filters.sort !== DEFAULT_PAYMENT_FILTERS.sort,
  );
}
