import { api, apiWithMeta } from "@/lib/api";
import type {
  SellerPurchase,
  SellerPurchaseDetail,
  SellerPurchasesMeta,
  SellerPurchasesQuery,
} from "@/components/dashboard/seller/purchases/types";

const DEFAULT_LIMIT = 10;

function buildQueryString(query: SellerPurchasesQuery): string {
  const params = new URLSearchParams();

  if (query.q?.trim()) params.set("q", query.q.trim());
  if (query.paymentStatus && query.paymentStatus !== "all") {
    params.set("paymentStatus", query.paymentStatus);
  }
  if (query.orderStatus && query.orderStatus !== "all") {
    params.set("orderStatus", query.orderStatus);
  }
  if (query.date?.trim()) params.set("date", query.date.trim());
  if (query.sort) params.set("sort", query.sort);
  if (query.page) params.set("page", String(query.page));
  if (query.limit) params.set("limit", String(query.limit));

  const value = params.toString();
  return value ? `?${value}` : "";
}

function buildFallbackMeta(
  query: SellerPurchasesQuery,
  itemCount: number,
): SellerPurchasesMeta {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
  };
}

export async function getSellerPurchases(
  query: SellerPurchasesQuery = {},
): Promise<{ items: SellerPurchase[]; meta: SellerPurchasesMeta }> {
  const { data, meta } = await apiWithMeta<SellerPurchase[], SellerPurchasesMeta>(
    `/seller/purchases${buildQueryString(query)}`,
  );

  const items = Array.isArray(data) ? data : [];

  return {
    items,
    meta: meta ?? buildFallbackMeta(query, items.length),
  };
}

export function getSellerPurchase(
  purchaseId: string,
): Promise<SellerPurchaseDetail> {
  return api<SellerPurchaseDetail>(
    `/seller/purchases/${encodeURIComponent(purchaseId)}`,
  );
}
