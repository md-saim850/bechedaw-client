import { cache } from "react";
import type { Listing } from "@/types/listing";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i;
const MAX_RELATED_LISTINGS = 8;
const RELATED_FETCH_LIMIT = 12;

export function isValidListingId(id: string): boolean {
  return OBJECT_ID_PATTERN.test(id);
}

export function isPublicListing(listing: Listing): boolean {
  return (
    !listing.isDeleted &&
    (listing.status === "approved" || listing.status === "active")
  );
}

export function getListingCategoryId(listing: Listing): string | undefined {
  if (listing.category && typeof listing.category === "object") {
    return listing.category._id || listing.categoryId || undefined;
  }
  if (typeof listing.category === "string" && listing.category.trim()) {
    return listing.category.trim();
  }
  return listing.categoryId || undefined;
}

async function fetchPublicApi(path: string): Promise<Response> {
  return fetch(`${API_URL}${path}`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
}

/**
 * Loads a public listing by id, including its populated public seller and
 * category summary from the listings API. React cache dedupes the request
 * between generateMetadata and the page render.
 */
export const getListingById = cache(
  async (id: string): Promise<Listing | null> => {
    if (!isValidListingId(id)) return null;

    const response = await fetchPublicApi(
      `/listings/${encodeURIComponent(id)}`,
    );

    if (response.status === 400 || response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Failed to load listing (${response.status})`);
    }

    const payload = (await response.json()) as { data?: Listing };
    return payload?.data ?? null;
  },
);

export async function getRelatedListings(
  categoryId: string | undefined,
  excludeListingId: string,
  limit = MAX_RELATED_LISTINGS,
): Promise<Listing[]> {
  if (!categoryId) return [];

  const safeLimit = Math.min(Math.max(1, limit), MAX_RELATED_LISTINGS);
  const params = new URLSearchParams({
    categoryId,
    limit: String(Math.max(RELATED_FETCH_LIMIT, safeLimit)),
    sort: "newest",
  });

  try {
    const response = await fetchPublicApi(`/listings?${params.toString()}`);
    if (!response.ok) return [];

    const payload = (await response.json()) as { data?: Listing[] };
    const items = Array.isArray(payload?.data) ? payload.data : [];

    return items
      .filter((item) => {
        if (!item || item._id === excludeListingId) return false;
        if (!isPublicListing(item)) return false;
        if (
          categoryId &&
          item.categoryId &&
          item.categoryId !== categoryId
        ) {
          return false;
        }
        return true;
      })
      .slice(0, safeLimit);
  } catch (error) {
    console.error("Related listings fetch error:", error);
    return [];
  }
}
