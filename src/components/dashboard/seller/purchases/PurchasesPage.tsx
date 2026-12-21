"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Loader2,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getSellerPurchases } from "@/lib/seller-purchases";
import { PurchaseCard } from "./PurchaseCard";
import { PurchaseEmptyState } from "./PurchaseEmptyState";
import { PurchaseFilters } from "./PurchaseFilters";
import { PurchasesPagination } from "./PurchasesPagination";
import { PurchasesTable } from "./PurchasesTable";
import { hasActivePurchaseFilters } from "./purchase-utils";
import type {
  SellerPurchase,
  SellerPurchasesFilterValues,
  SellerPurchasesMeta,
} from "./types";

const PAGE_SIZE = 10;

const DEFAULT_FILTERS: SellerPurchasesFilterValues = {
  search: "",
  paymentStatus: "all",
  orderStatus: "all",
  date: "",
  sort: "newest",
};

const EMPTY_META: SellerPurchasesMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

function PurchasesSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      aria-busy="true"
      aria-label="Loading your purchases"
    >
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div>
          <div className="h-5 w-28 animate-pulse rounded bg-gray-100" />
          <div className="mt-2 h-3 w-24 animate-pulse rounded bg-gray-100" />
        </div>
        <div className="h-5 w-24 animate-pulse rounded-full bg-gray-100" />
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[1100px]">
          <div className="flex gap-4 border-b border-gray-100 bg-gray-50/80 px-4 py-4">
            {[80, 48, 180, 110, 100, 80, 90, 90, 120].map((width, index) => (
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
              <div className="min-w-[180px] flex-1">
                <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-gray-100" />
              </div>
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

export function PurchasesPage() {
  const [filters, setFilters] = useState<SellerPurchasesFilterValues>({
    ...DEFAULT_FILTERS,
  });
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [items, setItems] = useState<SellerPurchase[]>([]);
  const [meta, setMeta] = useState<SellerPurchasesMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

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

    getSellerPurchases({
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
            : "Unable to load your purchases",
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
    (patch: Partial<SellerPurchasesFilterValues>) => {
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

  const hasActiveFilters = hasActivePurchaseFilters(filters);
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
            My Purchases
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-gray-500">
            Track orders you have placed with other sellers, review payment and
            delivery details, and keep your purchase history separate from your
            sales.
          </p>
        </div>

        <Link
          href="/browse"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-leaf hover:text-leaf"
        >
          <ShoppingBag size={16} />
          Browse Marketplace
        </Link>
      </header>

      {showFilters ? (
        <PurchaseFilters
          filters={filters}
          hasActiveFilters={hasActiveFilters}
          onChange={handleFiltersChange}
          onClear={clearFilters}
        />
      ) : null}

      {isInitialLoading ? (
        <PurchasesSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load your purchases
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
        <PurchaseEmptyState
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      ) : (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Your purchases"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Purchases</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total} {meta.total === 1 ? "purchase" : "purchases"} found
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
              <PurchasesTable purchases={items} />
            </div>

            <div className="grid gap-4 p-4 md:hidden">
              {items.map((purchase) => (
                <PurchaseCard key={purchase._id} purchase={purchase} />
              ))}
            </div>
          </div>

          <PurchasesPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={handlePageChange}
          />
        </section>
      )}
    </div>
  );
}
