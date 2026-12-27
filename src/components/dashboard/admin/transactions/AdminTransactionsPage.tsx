"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CreditCard,
  Loader2,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getAdminTransactions } from "@/lib/admin-transactions";
import { cn } from "@/lib/utils";
import { EmptyTransactionsState } from "./EmptyTransactionsState";
import { TransactionDetails } from "./TransactionDetails";
import { TransactionsCards } from "./TransactionsCards";
import { TransactionsFilters } from "./TransactionsFilters";
import { TransactionsPagination } from "./TransactionsPagination";
import { TransactionsSkeleton } from "./TransactionsSkeleton";
import {
  TransactionsStats,
  TransactionsStatsSkeleton,
} from "./TransactionsStats";
import { TransactionsTable } from "./TransactionsTable";
import { hasActiveTransactionFilters } from "./transaction-utils";
import type {
  AdminTransaction,
  AdminTransactionsFilterValues,
  AdminTransactionsMeta,
} from "./types";

const PAGE_SIZE = 10;

const DEFAULT_FILTERS: AdminTransactionsFilterValues = {
  paymentStatus: "all",
  dateFrom: "",
  dateTo: "",
  sort: "newest",
};

const EMPTY_META: AdminTransactionsMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
  stats: {
    totalTransactions: 0,
    paidTransactions: 0,
    pendingTransactions: 0,
    refundedTransactions: 0,
    failedTransactions: 0,
    collectedRevenue: 0,
  },
};

export function AdminTransactionsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState<AdminTransactionsFilterValues>(
    DEFAULT_FILTERS,
  );
  const [page, setPage] = useState(1);

  const [transactions, setTransactions] = useState<AdminTransaction[]>([]);
  const [meta, setMeta] = useState<AdminTransactionsMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [detailsId, setDetailsId] = useState<string | null>(null);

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

    getAdminTransactions({
      q: debouncedSearch,
      paymentStatus: filters.paymentStatus,
      dateFrom: filters.dateFrom,
      dateTo: filters.dateTo,
      sort: filters.sort,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setTransactions(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load transactions",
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
    (patch: Partial<AdminTransactionsFilterValues>) => {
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

  const openDetails = useCallback((transaction: AdminTransaction) => {
    setDetailsId(transaction._id);
  }, []);

  const closeDetails = useCallback(() => {
    setDetailsId(null);
  }, []);

  const hasFilters = hasActiveTransactionFilters(
    filters,
    debouncedSearch || search,
  );
  const isInitialLoading = loading && transactions.length === 0 && !error;
  const showListSection =
    !error && (meta.total > 0 || transactions.length > 0 || hasFilters);

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            Transaction Management
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-gray-500">
            Review marketplace payment records, track collected revenue from
            successfully paid transactions, and inspect transaction details.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
          <CreditCard size={17} className="text-leaf" />
          {meta.stats.totalTransactions.toLocaleString("en-BD")}{" "}
          {meta.stats.totalTransactions === 1
            ? "transaction"
            : "transactions"}
        </div>
      </header>

      {!error ? (
        isInitialLoading ? (
          <TransactionsStatsSkeleton />
        ) : (
          <TransactionsStats stats={meta.stats} />
        )
      ) : null}

      <TransactionsFilters
        search={search}
        filters={filters}
        hasActiveFilters={hasFilters}
        disabled={loading && isInitialLoading}
        onSearchChange={setSearch}
        onChange={handleFilterChange}
        onClear={clearFilters}
      />

      {isInitialLoading ? (
        <TransactionsSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load transactions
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
        <EmptyTransactionsState
          variant={hasFilters ? "no-results" : "empty"}
          onClearFilters={hasFilters ? clearFilters : undefined}
        />
      ) : showListSection ? (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Platform transactions"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Transactions</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total.toLocaleString("en-BD")}{" "}
                {meta.total === 1 ? "transaction" : "transactions"} found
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
            <div className="hidden md:block">
              <TransactionsTable
                transactions={transactions}
                disabled={loading}
                onView={openDetails}
              />
            </div>
            <TransactionsCards
              transactions={transactions}
              disabled={loading}
              onView={openDetails}
            />
          </div>

          <TransactionsPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      ) : null}

      <TransactionDetails
        transactionId={detailsId}
        onClose={closeDetails}
      />
    </div>
  );
}
