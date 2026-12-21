import {
  formatBDT,
  formatDashboardDate,
} from "../dashboard-format";
import type {
  SellerOrderStatus,
  SellerOrderStatusFilter,
  SellerPaymentStatus,
  SellerPaymentStatusFilter,
  SellerSale,
  SellerSalesFilterValues,
  SellerSalesSort,
  SellerSaleUpdatableStatus,
} from "./types";

export { formatBDT, formatDashboardDate };

export const PAYMENT_STATUS_OPTIONS: Array<{
  value: SellerPaymentStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All payment statuses" },
  { value: "paid", label: "Paid" },
  { value: "unpaid", label: "Unpaid" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

export const ORDER_STATUS_OPTIONS: Array<{
  value: SellerOrderStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All order statuses" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

export const SALES_SORT_OPTIONS: Array<{
  value: SellerSalesSort;
  label: string;
}> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export function formatSaleStatusLabel(status: string): string {
  const normalized = status.trim().toLowerCase();
  if (!normalized) return "Unknown";
  return normalized
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getDisplayOrderId(
  order: Pick<SellerSale, "_id" | "orderNumber">,
): string {
  if (order.orderNumber?.trim()) {
    const number = order.orderNumber.trim();
    return number.startsWith("#") ? number : `#${number}`;
  }
  return `#${order._id.slice(-8).toUpperCase()}`;
}

export function formatSaleDateTime(value: string | null | undefined): string {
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

export function formatSaleDate(value: string | null | undefined): string {
  if (!value) return "—";
  return formatDashboardDate(value);
}

export function hasActiveSalesFilters(
  filters: SellerSalesFilterValues,
): boolean {
  return Boolean(
    filters.search.trim() ||
      filters.paymentStatus !== "all" ||
      filters.orderStatus !== "all" ||
      filters.date ||
      filters.sort !== "newest",
  );
}

export function getAllowedNextStatuses(
  order: Pick<SellerSale, "orderStatus" | "paymentStatus" | "allowedNextStatuses">,
): SellerSaleUpdatableStatus[] {
  if (Array.isArray(order.allowedNextStatuses)) {
    return order.allowedNextStatuses;
  }

  if (order.paymentStatus.trim().toLowerCase() !== "paid") return [];
  const status = order.orderStatus.trim().toLowerCase();
  if (status === "confirmed" || status === "processing") return ["shipped"];
  if (status === "shipped") return ["delivered"];
  return [];
}

export function getStatusActionLabel(
  status: SellerSaleUpdatableStatus,
): string {
  return status === "shipped" ? "Mark as Shipped" : "Mark as Delivered";
}

export function getStatusActionShortLabel(
  status: SellerSaleUpdatableStatus,
): string {
  return status === "shipped" ? "Ship" : "Delivered";
}

export const ORDER_STATUS_SEQUENCE: SellerOrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
];

export type { SellerPaymentStatus };
