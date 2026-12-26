import { api, apiWithMeta } from "@/lib/api";
import type {
  SellerSale,
  SellerSaleDetail,
  SellerSalesMeta,
  SellerSalesQuery,
} from "@/components/dashboard/seller/sales/types";

const DEFAULT_LIMIT = 10;

function buildQueryString(query: SellerSalesQuery): string {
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
  query: SellerSalesQuery,
  itemCount: number,
): SellerSalesMeta {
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

export async function getSellerSales(
  query: SellerSalesQuery = {},
): Promise<{ items: SellerSale[]; meta: SellerSalesMeta }> {
  const { data, meta } = await apiWithMeta<SellerSale[], SellerSalesMeta>(
    `/seller/sales${buildQueryString(query)}`,
  );

  const items = Array.isArray(data) ? data : [];

  return {
    items,
    meta: meta ?? buildFallbackMeta(query, items.length),
  };
}

export function getSellerSale(orderId: string): Promise<SellerSaleDetail> {
  return api<SellerSaleDetail>(
    `/seller/sales/${encodeURIComponent(orderId)}`,
  );
}

export interface UpdateSellerSaleStatusInput {
  status: "shipped";
  carrier?: string;
  trackingNumber?: string;
}

export function updateSellerSaleStatus(
  orderId: string,
  input: UpdateSellerSaleStatusInput,
): Promise<SellerSaleDetail> {
  const body: UpdateSellerSaleStatusInput = { status: input.status };
  const carrier = input.carrier?.trim();
  const trackingNumber = input.trackingNumber?.trim();
  if (carrier) body.carrier = carrier;
  if (trackingNumber) body.trackingNumber = trackingNumber;

  return api<SellerSaleDetail>(
    `/seller/sales/${encodeURIComponent(orderId)}/status`,
    {
      method: "PATCH",
      body: JSON.stringify(body),
    },
  );
}
