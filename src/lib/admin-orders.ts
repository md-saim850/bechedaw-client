import { api, apiWithMeta } from "@/lib/api";
import type {
  AdminOrder,
  AdminOrderDetail,
  AdminOrderRefundInput,
  AdminOrdersMeta,
  AdminOrdersQuery,
} from "@/components/dashboard/admin/orders/types";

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
): AdminOrdersMeta {
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
  };
}

export async function getAdminOrders(
  query: AdminOrdersQuery = {},
): Promise<{ items: AdminOrder[]; meta: AdminOrdersMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<AdminOrder[], AdminOrdersMeta>(
    `/admin/orders${buildQueryString({
      q: query.q?.trim(),
      orderStatus:
        query.orderStatus && query.orderStatus !== "all"
          ? query.orderStatus
          : undefined,
      paymentStatus:
        query.paymentStatus && query.paymentStatus !== "all"
          ? query.paymentStatus
          : undefined,
      dateFrom: query.dateFrom?.trim(),
      dateTo: query.dateTo?.trim(),
      sort: query.sort,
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

export function getAdminOrder(orderId: string): Promise<AdminOrderDetail> {
  return api<AdminOrderDetail>(
    `/admin/orders/${encodeURIComponent(orderId)}`,
  );
}

export function refundAdminOrder(
  orderId: string,
  input: AdminOrderRefundInput,
): Promise<AdminOrderDetail> {
  return api<AdminOrderDetail>(
    `/admin/orders/${encodeURIComponent(orderId)}/refund`,
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}
