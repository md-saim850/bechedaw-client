import { apiWithMeta } from "@/lib/api";
import type {
  SellerPayment,
  SellerPaymentsMeta,
  SellerPaymentsQuery,
} from "@/components/dashboard/seller/payments/types";

const DEFAULT_LIMIT = 10;

function buildFallbackMeta(
  page: number,
  limit: number,
  itemCount: number,
): SellerPaymentsMeta {
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
  };
}

export async function getSellerPayments(
  query: SellerPaymentsQuery = {},
): Promise<{ items: SellerPayment[]; meta: SellerPaymentsMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const params = new URLSearchParams();

  if (query.q?.trim()) params.set("q", query.q.trim());
  if (query.paymentStatus && query.paymentStatus !== "all") {
    params.set("paymentStatus", query.paymentStatus);
  }
  if (query.dateFrom?.trim()) params.set("dateFrom", query.dateFrom.trim());
  if (query.dateTo?.trim()) params.set("dateTo", query.dateTo.trim());
  if (query.sort) params.set("sort", query.sort);
  params.set("page", String(page));
  params.set("limit", String(limit));

  const { data, meta } = await apiWithMeta<
    SellerPayment[],
    SellerPaymentsMeta
  >(`/seller/payments?${params.toString()}`, { signal: query.signal });

  const items = Array.isArray(data) ? data : [];
  return {
    items,
    meta: meta ?? buildFallbackMeta(page, limit, items.length),
  };
}
