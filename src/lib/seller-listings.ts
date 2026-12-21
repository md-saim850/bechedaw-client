import { api, apiWithMeta } from "@/lib/api";
import type {
  CreateSellerListingPayload,
  DeleteSellerListingResult,
  ListingCategoryOption,
  SellerListing,
  SellerListingDetail,
  SellerListingsMeta,
  SellerListingsQuery,
  UpdateSellerListingPayload,
} from "@/components/dashboard/seller/listings/types";

const DEFAULT_LIMIT = 10;

function buildQueryString(query: SellerListingsQuery): string {
  const params = new URLSearchParams();

  if (query.q?.trim()) params.set("q", query.q.trim());
  if (query.status && query.status !== "all") {
    params.set("status", query.status);
  }
  if (query.categoryId) params.set("categoryId", query.categoryId);
  if (query.sort) params.set("sort", query.sort);
  if (query.page) params.set("page", String(query.page));
  if (query.limit) params.set("limit", String(query.limit));

  const value = params.toString();
  return value ? `?${value}` : "";
}

function buildFallbackMeta(
  query: SellerListingsQuery,
  itemCount: number,
): SellerListingsMeta {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
    categories: [],
  };
}

export async function getSellerListings(
  query: SellerListingsQuery = {},
): Promise<{ items: SellerListing[]; meta: SellerListingsMeta }> {
  const { data, meta } = await apiWithMeta<
    SellerListing[],
    SellerListingsMeta
  >(`/seller/listings${buildQueryString(query)}`);

  const items = Array.isArray(data) ? data : [];

  return {
    items,
    meta: meta ?? buildFallbackMeta(query, items.length),
  };
}

export function getSellerListing(
  listingId: string,
): Promise<SellerListingDetail> {
  return api<SellerListingDetail>(
    `/seller/listings/${encodeURIComponent(listingId)}`,
  );
}

export function deleteSellerListing(
  listingId: string,
): Promise<DeleteSellerListingResult> {
  return api<DeleteSellerListingResult>(
    `/seller/listings/${encodeURIComponent(listingId)}`,
    { method: "DELETE" },
  );
}

export function getListingCategories(): Promise<ListingCategoryOption[]> {
  return api<ListingCategoryOption[]>("/seller/listings/categories");
}

export function createSellerListing(
  payload: CreateSellerListingPayload,
): Promise<SellerListingDetail> {
  return api<SellerListingDetail>("/seller/listings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateSellerListing(
  listingId: string,
  payload: UpdateSellerListingPayload,
): Promise<SellerListingDetail> {
  return api<SellerListingDetail>(
    `/seller/listings/${encodeURIComponent(listingId)}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );
}
