import { api, apiWithMeta } from "@/lib/api";
import type {
  BuyerPaymentDetail,
  BuyerPaymentHistoryMeta,
  BuyerPaymentItem,
  BuyerPaymentSort,
  BuyerPaymentStatusFilter,
  CheckoutSessionResult,
  PaymentStatusResult,
} from "@/types/payment";

export interface GetPaymentStatusOptions {
  orderId?: string;
  sessionId?: string;
  signal?: AbortSignal;
}

export async function getPaymentStatus({
  orderId,
  sessionId,
  signal,
}: GetPaymentStatusOptions): Promise<PaymentStatusResult> {
  const params = new URLSearchParams();
  if (orderId?.trim()) params.set("order_id", orderId.trim());
  if (sessionId?.trim()) params.set("session_id", sessionId.trim());

  const query = params.toString();
  if (!query) {
    throw new Error("A checkout session or order reference is required.");
  }

  return api<PaymentStatusResult>(`/payments/status?${query}`, { signal });
}

export async function retryOrderPayment(
  orderId: string,
): Promise<CheckoutSessionResult> {
  return api<CheckoutSessionResult>("/payments/create-checkout-session", {
    method: "POST",
    body: JSON.stringify({ orderId }),
  });
}

export interface BuyerPaymentHistoryParams {
  search?: string;
  status?: BuyerPaymentStatusFilter;
  page?: number;
  limit?: number;
  sort?: BuyerPaymentSort;
  signal?: AbortSignal;
}

export interface BuyerPaymentHistoryPage {
  items: BuyerPaymentItem[];
  meta: BuyerPaymentHistoryMeta;
}

export async function getBuyerPaymentHistory({
  search,
  status,
  page = 1,
  limit = 10,
  sort = "newest",
  signal,
}: BuyerPaymentHistoryParams): Promise<BuyerPaymentHistoryPage> {
  const params = new URLSearchParams();
  if (search?.trim()) params.set("search", search.trim());
  if (status && status !== "all") params.set("status", status);
  params.set("page", String(page));
  params.set("limit", String(limit));
  params.set("sort", sort);

  const { data, meta } = await apiWithMeta<
    BuyerPaymentItem[],
    Partial<BuyerPaymentHistoryMeta>
  >(`/payments/history?${params.toString()}`, { signal });

  const items = Array.isArray(data) ? data : [];
  const safeTotal =
    typeof meta?.total === "number" && Number.isFinite(meta.total)
      ? meta.total
      : items.length;
  const safeLimit =
    typeof meta?.limit === "number" && meta.limit > 0 ? meta.limit : limit;
  const safePage =
    typeof meta?.page === "number" && meta.page > 0 ? meta.page : page;
  const totalPages =
    typeof meta?.totalPages === "number" && meta.totalPages >= 0
      ? meta.totalPages
      : safeTotal > 0
        ? Math.ceil(safeTotal / safeLimit)
        : 0;

  return {
    items,
    meta: {
      page: safePage,
      limit: safeLimit,
      total: safeTotal,
      totalPages,
    },
  };
}

export async function getBuyerPaymentDetail(
  paymentId: string,
  signal?: AbortSignal,
): Promise<BuyerPaymentDetail> {
  const trimmed = paymentId.trim();
  if (!trimmed) throw new Error("Payment reference is missing.");
  return api<BuyerPaymentDetail>(
    `/payments/history/${encodeURIComponent(trimmed)}`,
    { signal },
  );
}

export function formatPaymentAmount(
  amount: number | null,
  currency: string,
): string | null {
  if (amount === null || !Number.isFinite(amount)) return null;

  const code = currency.trim().toUpperCase() || "BDT";
  const formatted = amount.toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  });

  if (code === "BDT") return `৳${formatted}`;

  try {
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: code,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${code} ${formatted}`;
  }
}

export function formatPaymentDate(value: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
