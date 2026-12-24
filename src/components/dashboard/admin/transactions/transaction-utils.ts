import { formatSaleStatusLabel } from "@/components/dashboard/seller/sales/sales-utils";
import type {
  AdminTransaction,
  AdminTransactionStatusFilter,
  AdminTransactionsFilterValues,
  AdminTransactionsSort,
} from "./types";

export {
  formatBDT,
  formatDashboardDate,
} from "@/components/dashboard/seller/dashboard-format";

export {
  formatSaleDateTime as formatTransactionDateTime,
} from "@/components/dashboard/seller/sales/sales-utils";

export { formatSaleStatusLabel };

export const TRANSACTION_PAYMENT_STATUS_OPTIONS: Array<{
  value: AdminTransactionStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All payment statuses" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "unpaid", label: "Unpaid" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

export const TRANSACTION_SORT_OPTIONS: Array<{
  value: AdminTransactionsSort;
  label: string;
}> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export function formatPaymentMethod(method: string): string {
  const normalized = method.trim().toLowerCase();
  if (!normalized || normalized === "unknown") return "Unknown";
  return formatSaleStatusLabel(normalized);
}

export function getDisplayTransactionOrderId(
  transaction: Pick<AdminTransaction, "orderId" | "orderNumber">,
): string {
  if (transaction.orderNumber?.trim()) {
    const number = transaction.orderNumber.trim();
    return number.startsWith("#") ? number : `#${number}`;
  }
  if (transaction.orderId) {
    return `#${transaction.orderId.slice(-8).toUpperCase()}`;
  }
  return "—";
}

export function hasActiveTransactionFilters(
  filters: AdminTransactionsFilterValues,
  search = "",
): boolean {
  return Boolean(
    search.trim() ||
      filters.paymentStatus !== "all" ||
      filters.dateFrom ||
      filters.dateTo ||
      filters.sort !== "newest",
  );
}
