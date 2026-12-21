import { formatBDT, formatDashboardDate } from "../dashboard-format";
import type {
  PurchaseOrderStatusFilter,
  PurchasePaymentStatusFilter,
  PurchasesSort,
  SellerPurchase,
  SellerPurchasesFilterValues,
} from "./types";

export { formatBDT, formatDashboardDate };

export const PAYMENT_STATUS_OPTIONS: Array<{
  value: PurchasePaymentStatusFilter;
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
  value: PurchaseOrderStatusFilter;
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

export const PURCHASES_SORT_OPTIONS: Array<{
  value: PurchasesSort;
  label: string;
}> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export function formatPurchaseStatusLabel(status: string): string {
  const normalized = status.trim().toLowerCase();
  if (!normalized) return "Unknown";
  return normalized
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getDisplayOrderId(
  purchase: Pick<SellerPurchase, "_id" | "orderNumber">,
): string {
  if (purchase.orderNumber?.trim()) {
    const number = purchase.orderNumber.trim();
    return number.startsWith("#") ? number : `#${number}`;
  }
  return `#${purchase._id.slice(-8).toUpperCase()}`;
}

export function formatPurchaseDateTime(
  value: string | null | undefined,
): string {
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

export function formatPurchaseDate(value: string | null | undefined): string {
  if (!value) return "—";
  return formatDashboardDate(value);
}

export function hasActivePurchaseFilters(
  filters: SellerPurchasesFilterValues,
): boolean {
  return Boolean(
    filters.search.trim() ||
      filters.paymentStatus !== "all" ||
      filters.orderStatus !== "all" ||
      filters.date ||
      filters.sort !== "newest",
  );
}

export function getInitials(name: string, fallback = "?"): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || fallback
  );
}
