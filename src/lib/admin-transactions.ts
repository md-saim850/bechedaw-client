import { api, apiWithMeta } from "@/lib/api";
import type {
  AdminTransaction,
  AdminTransactionDetail,
  AdminTransactionsMeta,
  AdminTransactionsQuery,
} from "@/components/dashboard/admin/transactions/types";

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
): AdminTransactionsMeta {
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
    stats: {
      totalTransactions: itemCount,
      paidTransactions: 0,
      pendingTransactions: 0,
      refundedTransactions: 0,
      failedTransactions: 0,
      collectedRevenue: 0,
    },
  };
}

export async function getAdminTransactions(
  query: AdminTransactionsQuery = {},
): Promise<{ items: AdminTransaction[]; meta: AdminTransactionsMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<
    AdminTransaction[],
    AdminTransactionsMeta
  >(
    `/admin/transactions${buildQueryString({
      q: query.q?.trim(),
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

export function getAdminTransaction(
  transactionId: string,
): Promise<AdminTransactionDetail> {
  return api<AdminTransactionDetail>(
    `/admin/transactions/${encodeURIComponent(transactionId)}`,
  );
}
