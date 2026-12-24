import { api, apiWithMeta } from "@/lib/api";
import type {
  AdminListing,
  AdminListingDetail,
  AdminListingsMeta,
  AdminListingsQuery,
  RemoveAdminListingResult,
} from "@/components/dashboard/admin/listings/types";

const DEFAULT_LIMIT = 10;

function buildQueryString(
  query: Record<string, string | number | undefined>,
): string {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  const value = params.toString();
  return value ? `?${value}` : "";
}

function buildFallbackMeta(
  page: number,
  limit: number,
  itemCount: number,
): AdminListingsMeta {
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

export async function getAdminListings(
  query: AdminListingsQuery = {},
): Promise<{ items: AdminListing[]; meta: AdminListingsMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<AdminListing[], AdminListingsMeta>(
    `/admin/listings${buildQueryString({
      q: query.q?.trim(),
      status: query.status && query.status !== "all" ? query.status : undefined,
      categoryId: query.categoryId?.trim(),
      sort: query.sort,
      page,
      limit,
    })}`,
  );

  const items = Array.isArray(data) ? data : [];
  const fallback = buildFallbackMeta(page, limit, items.length);
  return {
    items,
    meta: meta
      ? {
          ...fallback,
          ...meta,
          categories: Array.isArray(meta.categories) ? meta.categories : [],
        }
      : fallback,
  };
}

export function getAdminListing(
  listingId: string,
): Promise<AdminListingDetail> {
  return api<AdminListingDetail>(
    `/admin/listings/${encodeURIComponent(listingId)}`,
  );
}

export function reviewAdminListing(
  listingId: string,
  input: { status: "approved" | "rejected"; rejectionReason?: string },
): Promise<AdminListingDetail> {
  return api<AdminListingDetail>(
    `/admin/listings/${encodeURIComponent(listingId)}/review`,
    {
      method: "PATCH",
      body: JSON.stringify(input),
    },
  );
}

export function featureAdminListing(
  listingId: string,
  featured: boolean,
): Promise<AdminListingDetail> {
  return api<AdminListingDetail>(
    `/admin/listings/${encodeURIComponent(listingId)}/feature`,
    {
      method: "PATCH",
      body: JSON.stringify({ featured }),
    },
  );
}

export function removeAdminListing(
  listingId: string,
): Promise<RemoveAdminListingResult> {
  return api<RemoveAdminListingResult>(
    `/admin/listings/${encodeURIComponent(listingId)}`,
    {
      method: "DELETE",
    },
  );
}
