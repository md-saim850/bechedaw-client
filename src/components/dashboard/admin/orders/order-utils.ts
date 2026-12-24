import type { AdminOrdersFilterValues } from "./types";

export {
  formatBDT,
  formatDashboardDate,
} from "@/components/dashboard/seller/dashboard-format";

export {
  ORDER_STATUS_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
  SALES_SORT_OPTIONS as ORDER_SORT_OPTIONS,
  formatSaleDateTime as formatOrderDateTime,
  formatSaleStatusLabel,
  getDisplayOrderId,
} from "@/components/dashboard/seller/sales/sales-utils";

export function hasActiveOrderFilters(
  filters: AdminOrdersFilterValues,
  search = "",
): boolean {
  return Boolean(
    search.trim() ||
      filters.orderStatus !== "all" ||
      filters.paymentStatus !== "all" ||
      filters.dateFrom ||
      filters.dateTo ||
      filters.sort !== "newest",
  );
}
