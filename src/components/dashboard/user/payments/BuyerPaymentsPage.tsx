"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

import { getBuyerPaymentHistory } from "@/lib/payments";
import type {
  BuyerPaymentHistoryMeta,
  BuyerPaymentItem,
} from "@/types/payment";

import { PaymentDetailsDialog } from "./PaymentDetailsDialog";
import {
  DEFAULT_PAYMENT_FILTERS,
  hasActivePaymentFilters,
} from "./payment-utils";
import { PaymentsCards } from "./PaymentsCards";
import { PaymentsFilters } from "./PaymentsFilters";
import { PaymentsHeader } from "./PaymentsHeader";
import { PaymentsPagination } from "./PaymentsPagination";
import {
  PaymentsEmptyState,
  PaymentsErrorState,
  PaymentsSkeleton,
} from "./PaymentsStates";
import { PaymentsTable } from "./PaymentsTable";
import type { PaymentsFilterValues } from "./types";

const PAGE_SIZE = 10;

const EMPTY_META: BuyerPaymentHistoryMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
};

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}

export function BuyerPaymentsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState<PaymentsFilterValues>(
    DEFAULT_PAYMENT_FILTERS,
  );
  const [page, setPage] = useState(1);

  const [payments, setPayments] = useState<BuyerPaymentItem[]>([]);
  const [meta, setMeta] = useState<BuyerPaymentHistoryMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    getBuyerPaymentHistory({
      search: debouncedSearch,
      status: filters.status,
      sort: filters.sort,
      page,
      limit: PAGE_SIZE,
      signal: controller.signal,
    })
      .then((result) => {
        if (!active) return;
        setPayments(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active || isAbortError(loadError)) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load payment history",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [debouncedSearch, filters.status, filters.sort, page, reloadKey]);

  useEffect(() => {
    if (loading) return;
    const maxPage = Math.max(1, meta.totalPages);
    if (page > maxPage) setPage(maxPage);
  }, [loading, meta.totalPages, page]);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const handleFilterChange = useCallback(
    (patch: Partial<PaymentsFilterValues>) => {
      setFilters((current) => ({ ...current, ...patch }));
      setPage(1);
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setFilters(DEFAULT_PAYMENT_FILTERS);
    setPage(1);
  }, []);

  const openDetails = useCallback((payment: BuyerPaymentItem) => {
    setSelectedPaymentId(payment.id);
  }, []);

  const closeDetails = useCallback(() => {
    setSelectedPaymentId(null);
  }, []);

  const hasFilters = hasActivePaymentFilters(
    filters,
    debouncedSearch || search,
  );
  const initialLoading = loading && payments.length === 0 && !error;
  const showList = !error && (meta.total > 0 || payments.length > 0);

  return (
    <div className="space-y-6 sm:space-y-7">
      <PaymentsHeader
        total={!error && !initialLoading ? meta.total : undefined}
      />

      <PaymentsFilters
        search={search}
        filters={filters}
        hasActiveFilters={hasFilters}
        disabled={loading && initialLoading}
        onSearchChange={setSearch}
        onChange={handleFilterChange}
        onClear={clearFilters}
      />

      {initialLoading ? (
        <PaymentsSkeleton />
      ) : error ? (
        <PaymentsErrorState message={error} onRetry={retry} />
      ) : meta.total === 0 ? (
        <PaymentsEmptyState
          hasFilters={hasFilters}
          onClearFilters={hasFilters ? clearFilters : undefined}
        />
      ) : showList ? (
        <section
          aria-label="Your payment history"
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">
            <div>
              <h2 className="font-bold text-gray-900">All Payments</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total.toLocaleString("en-BD")}{" "}
                {meta.total === 1 ? "payment" : "payments"} found
                {debouncedSearch ? ` for “${debouncedSearch}”` : ""}
              </p>
            </div>

            {loading ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-leaf">
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                Updating...
              </span>
            ) : null}
          </div>

          <div
            className={
              loading ? "pointer-events-none opacity-60 transition-opacity" : ""
            }
          >
            <div className="hidden md:block">
              <PaymentsTable
                payments={payments}
                disabled={loading}
                onView={openDetails}
              />
            </div>
            <PaymentsCards
              payments={payments}
              disabled={loading}
              onView={openDetails}
            />
          </div>

          <PaymentsPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      ) : null}

      <PaymentDetailsDialog
        paymentId={selectedPaymentId}
        onClose={closeDetails}
      />
    </div>
  );
}
