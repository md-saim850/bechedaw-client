import { apiWithMeta } from "@/lib/api";
import type { Listing, ListingCondition } from "@/types/listing";

export type PublicListingSort =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "popular";

export interface PublicListingsQuery {
  q?: string;
  categoryId?: string;
  category?: string;
  condition?: ListingCondition | "";
  location?: string;
  minPrice?: string | number;
  maxPrice?: string | number;
  sellerId?: string;
  sort?: PublicListingSort;
  page?: number;
  limit?: number;
}

export interface PublicListingsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export const DEFAULT_BROWSE_LIMIT = 12;

export const PUBLIC_LISTING_CONDITIONS: Array<{
  value: ListingCondition;
  label: string;
}> = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like New" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
];

export const PUBLIC_LISTING_SORT_OPTIONS: Array<{
  value: PublicListingSort;
  label: string;
}> = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popular", label: "Most popular" },
];

function appendOptionalNumber(
  params: URLSearchParams,
  key: string,
  value: string | number | undefined,
) {
  if (value === undefined || value === null) return;
  const raw = String(value).trim();
  if (!raw) return;
  const parsed = Number(raw);
  if (Number.isFinite(parsed) && parsed >= 0) {
    params.set(key, String(parsed));
  }
}

export function buildListingsQueryParams(
  query: PublicListingsQuery,
): URLSearchParams {
  const params = new URLSearchParams();

  if (query.q?.trim()) params.set("q", query.q.trim());
  if (query.categoryId?.trim()) {
    params.set("categoryId", query.categoryId.trim());
  } else if (query.category?.trim()) {
    params.set("category", query.category.trim());
  }
  if (query.condition?.trim()) params.set("condition", query.condition.trim());
  if (query.location?.trim()) params.set("location", query.location.trim());
  if (query.sellerId?.trim()) params.set("sellerId", query.sellerId.trim());

  appendOptionalNumber(params, "minPrice", query.minPrice);
  appendOptionalNumber(params, "maxPrice", query.maxPrice);

  if (query.sort) params.set("sort", query.sort);
  params.set("page", String(Math.max(1, Math.floor(query.page ?? 1))));
  params.set(
    "limit",
    String(
      Math.min(40, Math.max(1, Math.floor(query.limit ?? DEFAULT_BROWSE_LIMIT))),
    ),
  );

  return params;
}

function buildFallbackMeta(
  page: number,
  limit: number,
  itemCount: number,
): PublicListingsMeta {
  const totalPages = itemCount > 0 ? 1 : 0;
  return {
    page,
    limit,
    total: itemCount,
    totalPages,
    hasNextPage: false,
    hasPreviousPage: totalPages > 0 && page > 1,
  };
}

export async function getPublicListings(
  query: PublicListingsQuery = {},
  init?: RequestInit,
): Promise<{ items: Listing[]; meta: PublicListingsMeta }> {
  const page = Math.max(1, Math.floor(query.page ?? 1));
  const limit = Math.min(
    40,
    Math.max(1, Math.floor(query.limit ?? DEFAULT_BROWSE_LIMIT)),
  );
  const params = buildListingsQueryParams({ ...query, page, limit });

  const { data, meta } = await apiWithMeta<Listing[], PublicListingsMeta>(
    `/listings?${params.toString()}`,
    init,
  );

  const items = Array.isArray(data) ? data : [];
  const fallback = buildFallbackMeta(page, limit, items.length);

  return {
    items,
    meta: meta ? { ...fallback, ...meta } : fallback,
  };
}
