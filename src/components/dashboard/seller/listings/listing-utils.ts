import { formatBDT, formatDashboardDate } from "../dashboard-format";
import type {
  SellerListingsFilterValues,
  SellerListingStatus,
  SellerListingStatusFilter,
  SellerListingsSort,
} from "./types";

export { formatBDT, formatDashboardDate };

export const LISTING_STATUS_OPTIONS: Array<{
  value: SellerListingStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "active", label: "Active" },
  { value: "sold", label: "Sold" },
  { value: "reserved", label: "Reserved" },
];

export const LISTING_SORT_OPTIONS: Array<{
  value: SellerListingsSort;
  label: string;
}> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function formatCategoryLabel(categoryId: string): string {
  if (!categoryId) return "Uncategorized";
  const cleaned = categoryId.replace(/^cat-/i, "");
  return cleaned
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export function formatConditionLabel(condition: string): string {
  if (!condition) return "Not specified";
  return condition
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatStatusLabel(status: SellerListingStatus): string {
  if (status === "sold") return "Sold";
  return status.charAt(0).toUpperCase() + status.slice(1).replace(/_/g, " ");
}

export function hasActiveListingFilters(
  filters: SellerListingsFilterValues,
): boolean {
  return Boolean(
    filters.search.trim() ||
      filters.status !== "all" ||
      filters.categoryId ||
      filters.sort !== "newest",
  );
}

export function getResultRange(
  page: number,
  limit: number,
  total: number,
): { from: number; to: number } {
  if (total === 0) return { from: 0, to: 0 };
  const from = (page - 1) * limit + 1;
  const to = Math.min(total, page * limit);
  return { from, to };
}
