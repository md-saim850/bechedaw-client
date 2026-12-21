"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Loader2,
  Package,
  RotateCcw,
  SearchX,
  ShoppingBag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getSellerSales } from "@/lib/seller-sales";
import { SalesCard } from "./SalesCard";
import { SalesFilters } from "./SalesFilters";
import { SalesPagination } from "./SalesPagination";
import { SalesTable } from "./SalesTable";
import { UpdateOrderStatusDialog } from "./UpdateOrderStatusDialog";
import { hasActiveSalesFilters } from "./sales-utils";
import type {
  SellerSale,
  SellerSalesFilterValues,
  SellerSalesMeta,
} from "./types";

const PAGE_SIZE = 10;

const DEFAULT_FILTERS: SellerSalesFilterValues = {
  search: "",
  paymentStatus: "all",
  orderStatus: "all",
  date: "",
  sort: "newest",
};

const EMPTY_META: SellerSalesMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

function SalesSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      aria-busy="true"
      aria-label="Loading your sales"
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div>
          <div className="h-5 w-28 animate-pulse rounded bg-gray-100" />
          <div className="mt-2 h-3 w-24 animate-pulse rounded bg-gray-100" />
        </div>
        <div className="h-5 w-24 animate-pulse rounded-full bg-gray-100" />
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[1280px]">
          <div className="flex gap-4 border-b border-gray-100 bg-gray-50/80 px-4 py-4">
            {[80, 48, 170, 110, 100, 90, 80, 90, 90, 140].map((width, index) => (
              <div
                key={index}
                className="h-3 animate-pulse rounded bg-gray-200"
                style={{ width }}
              />
            ))}
          </div>

          {Array.from({ length: rows }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b border-gray-100 px-4 py-4 last:border-0"
            >
              <div className="h-4 w-16 animate-pulse rounded bg-gray-100" />
              <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-gray-100" />
              <div className="min-w-[170px] flex-1">
                <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-gray-100" />
              </div>
              <div className="h-4 w-24 animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-24 animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-20 animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-16 animate-pulse rounded bg-gray-100" />
              <div className="h-6 w-16 animate-pulse rounded-full bg-gray-100" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-gray-100" />
              <div className="h-8 w-28 animate-pulse rounded-lg bg-gray-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SellerSalesPage() {
  const [filters, setFilters] = useState<SellerSalesFilterValues>({
    ...DEFAULT_FILTERS,
  });
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [items, setItems] = useState<SellerSale[]>([]);
  const [meta, setMeta] = useState<SellerSalesMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [dialogOrder, setDialogOrder] = useState<SellerSale | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [filters.search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getSellerSales({
      q: debouncedSearch,
      paymentStatus: filters.paymentStatus,
      orderStatus: filters.orderStatus,
      date: filters.date,
      sort: filters.sort,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setItems(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load your sales",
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
    filters.paymentStatus,
    filters.orderStatus,
    filters.date,
    filters.sort,
    page,
    reloadKey,
  ]);

  useEffect(() => {
    if (loading) return;
    const maxPage = Math.max(1, meta.totalPages);
    if (page > maxPage) setPage(maxPage);
  }, [loading, meta.totalPages, page]);

  const handleFiltersChange = useCallback(
    (patch: Partial<SellerSalesFilterValues>) => {
      setFilters((previous) => ({ ...previous, ...patch }));
      if (
        patch.paymentStatus !== undefined ||
        patch.orderStatus !== undefined ||
        patch.date !== undefined ||
        patch.sort !== undefined
      ) {
        setPage(1);
      }
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS });
    setDebouncedSearch("");
    setPage(1);
  }, []);

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
  }, []);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const openUpdateDialog = useCallback((order: SellerSale) => {
    setDialogOrder(order);
  }, []);

  const closeUpdateDialog = useCallback(() => {
    setDialogOrder(null);
  }, []);

  const handleOrderUpdated = useCallback(() => {
    setDialogOrder(null);
    setReloadKey((key) => key + 1);
  }, []);

  const hasActiveFilters = hasActiveSalesFilters(filters);
  const showFilters =
    !error && (meta.total > 0 || items.length > 0 || hasActiveFilters);
  const isInitialLoading = loading && items.length === 0;

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Seller Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            My Sales
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-gray-500">
            Review orders received from buyers, track payments and delivery, and
            update fulfillment status.
          </p>
        </div>

        <Link
          href="/dashboard/seller/listings"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-leaf hover:text-leaf"
        >
          <Package size={16} />
          My Listings
        </Link>
      </header>

      {showFilters ? (
        <SalesFilters
          filters={filters}
          hasActiveFilters={hasActiveFilters}
          onChange={handleFiltersChange}
          onClear={clearFilters}
        />
      ) : null}

      {isInitialLoading ? (
        <SalesSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load your sales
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
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-4 py-14 text-center shadow-sm sm:px-8">
          <div
            className={
              hasActiveFilters
                ? "flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600"
                : "flex h-16 w-16 items-center justify-center rounded-2xl bg-mint text-leaf"
            }
          >
            {hasActiveFilters ? (
              <SearchX size={30} aria-hidden="true" />
            ) : (
              <ShoppingBag size={30} aria-hidden="true" />
            )}
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            {hasActiveFilters ? "No sales match your filters" : "No sales yet"}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
            {hasActiveFilters
              ? "Try a different order ID, product name, payment status, order status or date to find the sale you are looking for."
              : "Orders from buyers will appear here as soon as your listings start selling. You can track payment and delivery details from this page."}
          </p>

          <div className="mt-5">
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="outline"
                onClick={clearFilters}
                className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:bg-green-50 hover:text-leaf"
              >
                <RotateCcw size={15} />
                Clear all filters
              </Button>
            ) : (
              <Link
                href="/dashboard/seller/listings"
                className="inline-flex items-center gap-2 rounded-xl bg-leaf px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf/90"
              >
                <Package size={16} />
                View My Listings
              </Link>
            )}
          </div>
        </div>
      ) : (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Your sales"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Sales</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total} {meta.total === 1 ? "order" : "orders"} found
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
            <div className="hidden md:block">
              <SalesTable orders={items} onUpdateStatus={openUpdateDialog} />
            </div>

            <div className="grid gap-4 p-4 md:hidden">
              {items.map((order) => (
                <SalesCard
                  key={order._id}
                  order={order}
                  onUpdateStatus={openUpdateDialog}
                />
              ))}
            </div>
          </div>

          <SalesPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={handlePageChange}
          />
        </section>
      )}

      <UpdateOrderStatusDialog
        order={dialogOrder}
        onClose={closeUpdateDialog}
        onUpdated={handleOrderUpdated}
      />
    </div>
  );
}
