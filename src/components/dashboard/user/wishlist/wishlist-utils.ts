import type {
  WishlistFilterValues,
  WishlistItem,
  WishlistSort,
} from "./types";

export function formatTaka(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return `৳${safeAmount.toLocaleString("en-BD")}`;
}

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
  const labels: Record<string, string> = {
    new: "New",
    "like-new": "Like New",
    used: "Used",
    refurbished: "Refurbished",
  };
  return (
    labels[condition] ??
    condition
      .split(/[-_ ]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")
  );
}

export function formatUnavailableReason(reason: string | null): string {
  if (!reason) return "Unavailable";
  const labels: Record<string, string> = {
    deleted: "Listing removed",
    sold: "Sold",
    rejected: "Rejected",
    pending: "Pending review",
    reserved: "Reserved",
    inactive: "Inactive",
    removed: "Removed",
    unavailable: "Unavailable",
  };
  return (
    labels[reason] ??
    reason.charAt(0).toUpperCase() + reason.slice(1).replace(/[-_]/g, " ")
  );
}

export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getSortLabel(sort: WishlistSort): string {
  const labels: Record<WishlistSort, string> = {
    newest: "Newest first",
    oldest: "Oldest first",
    "price-asc": "Lowest price",
    "price-desc": "Highest price",
  };
  return labels[sort];
}

export function filterAndSortWishlistItems(
  items: WishlistItem[],
  filters: WishlistFilterValues,
): WishlistItem[] {
  const searchTerm = filters.search.trim().toLowerCase();
  const minPrice = filters.minPrice.trim() === "" ? null : Number(filters.minPrice);
  const maxPrice = filters.maxPrice.trim() === "" ? null : Number(filters.maxPrice);
  const min = minPrice !== null && Number.isFinite(minPrice) ? minPrice : null;
  const max = maxPrice !== null && Number.isFinite(maxPrice) ? maxPrice : null;

  const filtered = items.filter((item) => {
    const listing = item.listing;

    if (searchTerm) {
      if (!listing || !listing.title.toLowerCase().includes(searchTerm)) {
        return false;
      }
    }

    if (filters.category) {
      if (!listing || listing.categoryId !== filters.category) return false;
    }

    if (min !== null || max !== null) {
      if (!listing) return false;
      if (min !== null && listing.price < min) return false;
      if (max !== null && listing.price > max) return false;
    }

    return true;
  });

  const getAddedTime = (item: WishlistItem) => {
    const time = new Date(item.addedAt).getTime();
    return Number.isNaN(time) ? 0 : time;
  };

  const getPrice = (item: WishlistItem) => {
    if (!item.listing) return null;
    const price = Number(item.listing.price);
    return Number.isFinite(price) ? price : null;
  };

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case "oldest":
        return getAddedTime(a) - getAddedTime(b);
      case "price-asc": {
        const priceA = getPrice(a);
        const priceB = getPrice(b);
        if (priceA === null && priceB === null) return getAddedTime(b) - getAddedTime(a);
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return priceA - priceB;
      }
      case "price-desc": {
        const priceA = getPrice(a);
        const priceB = getPrice(b);
        if (priceA === null && priceB === null) return getAddedTime(b) - getAddedTime(a);
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return priceB - priceA;
      }
      case "newest":
      default:
        return getAddedTime(b) - getAddedTime(a);
    }
  });
}

export function hasActiveWishlistFilters(filters: WishlistFilterValues): boolean {
  return Boolean(
    filters.search.trim() ||
      filters.category ||
      filters.minPrice.trim() ||
      filters.maxPrice.trim() ||
      filters.sort !== "newest",
  );
}
