import type { PaymentFilterOption } from "@/components/payments/PaymentFiltersBar";
import type { SellerPayment, SellerPaymentsFilterValues } from "./types";

export const DEFAULT_SELLER_PAYMENT_FILTERS: SellerPaymentsFilterValues = {
  paymentStatus: "all",
  dateFrom: "",
  dateTo: "",
  sort: "newest",
};

export const SELLER_PAYMENT_STATUS_OPTIONS: PaymentFilterOption[] = [
  { value: "all", label: "All statuses" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "unpaid", label: "Unpaid" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

export const SELLER_PAYMENT_SORT_OPTIONS: PaymentFilterOption[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export function hasActiveSellerPaymentFilters(
  filters: SellerPaymentsFilterValues,
  search: string,
): boolean {
  return (
    Boolean(search.trim()) ||
    filters.paymentStatus !== "all" ||
    Boolean(filters.dateFrom) ||
    Boolean(filters.dateTo) ||
    filters.sort !== "newest"
  );
}

export function formatSellerPaymentAmount(
  amount: number,
  currency: string,
): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const code = currency.trim().toUpperCase() || "BDT";
  const formatted = safeAmount.toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  });

  if (code === "BDT") return `৳${formatted}`;

  try {
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: code,
      maximumFractionDigits: 2,
    }).format(safeAmount);
  } catch {
    return `${code} ${formatted}`;
  }
}

export function formatSellerPaymentDate(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function getDisplaySellerOrderId(payment: SellerPayment): string {
  if (payment.orderNumber?.trim()) {
    const number = payment.orderNumber.trim();
    return number.startsWith("#") ? number : `#${number}`;
  }
  if (payment.orderId?.trim()) return payment.orderId.trim();
  return "—";
}
