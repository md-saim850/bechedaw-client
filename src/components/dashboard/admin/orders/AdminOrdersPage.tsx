"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  Loader2,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { getAdminOrders, refundAdminOrder } from "@/lib/admin-orders";
import { cn } from "@/lib/utils";
import { EmptyOrdersState } from "./EmptyOrdersState";
import { OrderDetails } from "./OrderDetails";
import { OrdersFilters } from "./OrdersFilters";
import { OrdersPagination } from "./OrdersPagination";
import { OrdersSkeleton } from "./OrdersSkeleton";
import { OrdersTable } from "./OrdersTable";
import { RefundDialog } from "./RefundDialog";
import {
  formatBDT,
  formatOrderDateTime,
  getDisplayOrderId,
  hasActiveOrderFilters,
} from "./order-utils";
import type {
  AdminOrder,
  AdminOrderDetail,
  AdminOrderRefundInput,
  AdminOrdersFilterValues,
  AdminOrdersMeta,
} from "./types";

const PAGE_SIZE = 10;

const DEFAULT_FILTERS: AdminOrdersFilterValues = {
  orderStatus: "all",
  paymentStatus: "all",
  dateFrom: "",
  dateTo: "",
  sort: "newest",
};

const EMPTY_META: AdminOrdersMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

export function AdminOrdersPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] =
    useState<AdminOrdersFilterValues>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);

  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [meta, setMeta] = useState<AdminOrdersMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [detailRefreshKey, setDetailRefreshKey] = useState(0);

  const [refundTarget, setRefundTarget] = useState<
    AdminOrder | AdminOrderDetail | null
  >(null);
  const [refundSubmitting, setRefundSubmitting] = useState(false);
  const [refundError, setRefundError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getAdminOrders({
      q: debouncedSearch,
      orderStatus: filters.orderStatus,
      paymentStatus: filters.paymentStatus,
      dateFrom: filters.dateFrom,
      dateTo: filters.dateTo,
      sort: filters.sort,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setOrders(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load orders",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    debouncedSearch,
    filters.orderStatus,
    filters.paymentStatus,
    filters.dateFrom,
    filters.dateTo,
    filters.sort,
    page,
    reloadKey,
  ]);

  useEffect(() => {
    if (loading) return;
    const maxPage = Math.max(1, meta.totalPages);
    if (page > maxPage) setPage(maxPage);
  }, [loading, meta.totalPages, page]);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const handleFilterChange = useCallback(
    (patch: Partial<AdminOrdersFilterValues>) => {
      setFilters((current) => ({ ...current, ...patch }));
      setPage(1);
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  }, []);

  const openDetails = useCallback((order: AdminOrder) => {
    setDetailsId(order._id);
  }, []);

  const closeDetails = useCallback(() => {
    setDetailsId(null);
  }, []);

  const requestRefund = useCallback((order: AdminOrder) => {
    if (!order.refund.eligible) {
      toast.error(
        order.refund.ineligibleReason ?? "This order is not eligible for a refund",
      );
      return;
    }
    setRefundError(null);
    setRefundTarget(order);
  }, []);

  const closeRefund = useCallback(() => {
    if (refundSubmitting) return;
    setRefundTarget(null);
    setRefundError(null);
  }, [refundSubmitting]);

  const handleConfirmRefund = useCallback(
    async (input: AdminOrderRefundInput) => {
      if (!refundTarget || refundSubmitting) return;
      const target = refundTarget;
      setRefundSubmitting(true);
      setRefundError(null);

      try {
        const result = await refundAdminOrder(target._id, input);
        if (result.refund.status === "processed") {
          toast.success(
            `Refund processed for ${getDisplayOrderId(result)} · ${formatOrderDateTime(result.refund.refundedAt)}`,
          );
        } else if (result.refund.status === "partial") {
          toast.success(
            `Partial refund of ${formatBDT(result.refund.amount ?? 0)} processed for ${getDisplayOrderId(result)}. Remaining refundable balance: ${formatBDT(result.refund.remainingAmount ?? 0)}.`,
          );
        } else if (
          result.refund.status === "processing" ||
          result.refund.status === "requested"
        ) {
          toast.success(
            `Refund submitted to Stripe for ${getDisplayOrderId(result)}. It will be marked refunded once Stripe confirms it.`,
          );
        } else {
          toast.error(
            `Refund status for ${getDisplayOrderId(result)}: ${result.refund.status}`,
          );
        }
        setRefundTarget(null);
        setRefundError(null);
        setReloadKey((key) => key + 1);
        setDetailRefreshKey((key) => key + 1);
      } catch (refundFailure) {
        const message =
          refundFailure instanceof Error
            ? refundFailure.message
            : "Unable to process refund";
        setRefundError(message);
        toast.error(message);
        setReloadKey((key) => key + 1);
        setDetailRefreshKey((key) => key + 1);
      } finally {
        setRefundSubmitting(false);
      }
    },
    [refundTarget, refundSubmitting],
  );

  const hasFilters = hasActiveOrderFilters(filters, debouncedSearch || search);
  const isInitialLoading = loading && orders.length === 0 && !error;
  const showListSection =
    !error && (meta.total > 0 || orders.length > 0 || hasFilters);

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            Order Management
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-gray-500">
            Monitor every marketplace order, review buyer and seller details,
            inspect shipping and payment records, and handle eligible refunds.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
          <ShoppingBag size={17} className="text-leaf" />
          {meta.total.toLocaleString("en-BD")}{" "}
          {meta.total === 1 ? "order" : "orders"}
        </div>
      </header>

      <OrdersFilters
        search={search}
        filters={filters}
        hasActiveFilters={hasFilters}
        disabled={loading && isInitialLoading}
        onSearchChange={setSearch}
        onChange={handleFilterChange}
        onClear={clearFilters}
      />

      {isInitialLoading ? (
        <OrdersSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load orders
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error}
          </p>

          <Button
            type="button"
            onClick={retry}
            className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw />
            Try again
          </Button>
        </div>
      ) : meta.total === 0 ? (
        <EmptyOrdersState
          variant={hasFilters ? "no-results" : "empty"}
          onClearFilters={hasFilters ? clearFilters : undefined}
        />
      ) : showListSection ? (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Platform orders"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Orders</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total.toLocaleString("en-BD")}{" "}
                {meta.total === 1 ? "order" : "orders"} found
                {debouncedSearch ? ` for “${debouncedSearch}”` : ""}
              </p>
            </div>

            {loading ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-leaf">
                <Loader2 size={14} className="animate-spin" />
                Updating...
              </span>
            ) : null}
          </div>

          <div
            className={cn(
              "transition-opacity",
              loading && "pointer-events-none opacity-60",
            )}
          >
            <OrdersTable
              orders={orders}
              disabled={refundSubmitting}
              onView={openDetails}
              onRefund={requestRefund}
            />
          </div>

          <OrdersPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      ) : null}

      <OrderDetails
        orderId={detailsId}
        refreshKey={detailRefreshKey}
        modalOpen={Boolean(refundTarget)}
        disabled={refundSubmitting}
        onClose={closeDetails}
        onRefund={requestRefund}
      />

      <RefundDialog
        order={refundTarget}
        isSubmitting={refundSubmitting}
        error={refundError}
        onClose={closeRefund}
        onConfirm={handleConfirmRefund}
      />
    </div>
  );
}
