import { api, apiWithMeta } from "@/lib/api";
import { getClientToken } from "@/lib/get-client-token";
import type { SellerListing } from "@/components/dashboard/seller/listings/types";
import type { SellerSale } from "@/components/dashboard/seller/sales/types";
import type {
  AdminSeller,
  AdminSellerDetail,
  AdminSellerSubQuery,
  AdminSellersMeta,
  AdminSellersQuery,
} from "@/components/dashboard/admin/sellers/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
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

function buildMeta(
  page: number,
  limit: number,
  total: number,
): AdminSellersMeta {
  const totalPages = total > 0 ? Math.ceil(total / limit) : 0;
  return {
    page,
    limit,
    total,
    totalPages,
    hasNextPage: total > 0 && page < totalPages,
    hasPreviousPage: total > 0 && page > 1,
  };
}

function buildFallbackMeta(
  page: number,
  limit: number,
  itemCount: number,
): AdminSellersMeta {
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
  };
}

export async function getAdminSellers(
  query: AdminSellersQuery = {},
): Promise<{ items: AdminSeller[]; meta: AdminSellersMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<AdminSeller[], AdminSellersMeta>(
    `/admin/sellers${buildQueryString({
      q: query.q?.trim(),
      status: query.status && query.status !== "all" ? query.status : undefined,
      page,
      limit,
    })}`,
  );

  const items = Array.isArray(data) ? data : [];
  return {
    items,
    meta: meta ?? buildFallbackMeta(page, limit, items.length),
  };
}

export function getAdminSeller(sellerId: string): Promise<AdminSellerDetail> {
  return api<AdminSellerDetail>(
    `/admin/sellers/${encodeURIComponent(sellerId)}`,
  );
}

export async function getAdminSellerListings(
  sellerId: string,
  query: AdminSellerSubQuery = {},
): Promise<{ items: SellerListing[]; meta: AdminSellersMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<SellerListing[], AdminSellersMeta>(
    `/admin/sellers/${encodeURIComponent(sellerId)}/listings${buildQueryString({
      page,
      limit,
    })}`,
  );

  const items = Array.isArray(data) ? data : [];
  return {
    items,
    meta: meta ?? buildFallbackMeta(page, limit, items.length),
  };
}

export async function getAdminSellerSales(
  sellerId: string,
  query: AdminSellerSubQuery = {},
): Promise<{ items: SellerSale[]; meta: AdminSellersMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<SellerSale[], AdminSellersMeta>(
    `/admin/sellers/${encodeURIComponent(sellerId)}/sales${buildQueryString({
      page,
      limit,
    })}`,
  );

  const items = Array.isArray(data) ? data : [];
  return {
    items,
    meta: meta ?? buildFallbackMeta(page, limit, items.length),
  };
}

export function approveAdminSeller(sellerId: string): Promise<AdminSeller> {
  return api<AdminSeller>(
    `/admin/sellers/${encodeURIComponent(sellerId)}/approve`,
    {
      method: "PATCH",
    },
  );
}

export function reviewAdminSellerApplication(
  sellerId: string,
  input: { status: "approved" | "rejected"; rejectionReason?: string },
): Promise<AdminSeller> {
  return api<AdminSeller>(
    `/admin/sellers/${encodeURIComponent(sellerId)}/review`,
    {
      method: "PATCH",
      body: JSON.stringify(input),
    },
  );
}

export function updateAdminSellerSuspension(
  sellerId: string,
  suspended: boolean,
): Promise<AdminSeller> {
  return api<AdminSeller>(
    `/admin/sellers/${encodeURIComponent(sellerId)}/suspension`,
    {
      method: "PATCH",
      body: JSON.stringify({ suspended }),
    },
  );
}

export function updateAdminSellerBanStatus(
  sellerId: string,
  isBanned: boolean,
): Promise<AdminSeller> {
  return api<AdminSeller>(
    `/admin/sellers/${encodeURIComponent(sellerId)}/ban`,
    {
      method: "PATCH",
      body: JSON.stringify({ isBanned }),
    },
  );
}

export interface AdminSellerDocument {
  blob: Blob;
  contentType: string;
  filename: string | null;
}

export async function getAdminSellerDocument(
  sellerId: string,
): Promise<AdminSellerDocument> {
  const token =
    typeof window !== "undefined" ? await getClientToken() : undefined;
  const response = await fetch(
    `${API_URL}/admin/sellers/${encodeURIComponent(sellerId)}/document`,
    {
      credentials: "include",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    },
  );

  if (!response.ok) {
    const body = await response
      .json()
      .catch(() => ({ message: "Unable to load verification document" }));
    throw new Error(body?.message || "Unable to load verification document");
  }

  const blob = await response.blob();
  const contentType =
    response.headers.get("content-type") ||
    blob.type ||
    "application/octet-stream";
  const disposition = response.headers.get("content-disposition") || "";
  const filenameMatch = /filename="?([^";]+)"?/i.exec(disposition);

  return {
    blob,
    contentType,
    filename: filenameMatch?.[1]?.trim() || null,
  };
}
