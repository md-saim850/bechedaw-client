"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CreditCard,
  ExternalLink,
  Loader2,
  Package,
  RotateCcw,
} from "lucide-react";

import {
  PaymentDataTable,
  type PaymentTableColumn,
} from "@/components/payments/PaymentDataTable";
import { PaymentFiltersBar } from "@/components/payments/PaymentFiltersBar";
import { PaymentPagination } from "@/components/payments/PaymentPagination";
import { PaymentStatusBadge } from "@/components/payments/PaymentStatusBadge";
import { Button } from "@/components/ui/button";
import { getSellerPayments } from "@/lib/seller-payments";
import { cn } from "@/lib/utils";

import {
  DEFAULT_SELLER_PAYMENT_FILTERS,
  formatSellerPaymentAmount,
  formatSellerPaymentDate,
  getDisplaySellerOrderId,
  hasActiveSellerPaymentFilters,
  SELLER_PAYMENT_SORT_OPTIONS,
  SELLER_PAYMENT_STATUS_OPTIONS,
} from "./seller-payment-utils";
import { SellerPaymentsCards } from "./SellerPaymentsCards";
import type {
  SellerPayment,
  SellerPaymentsFilterValues,
  SellerPaymentsMeta,
  SellerPaymentsSort,
  SellerPaymentStatusFilter,
} from "./types";

const PAGE_SIZE = 10;

const EMPTY_META: SellerPaymentsMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}

export function SellerPaymentsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState<SellerPaymentsFilterValues>(
    DEFAULT_SELLER_PAYMENT_FILTERS,
  );
  const [page, setPage] = useState(1);

  const [payments, setPayments] = useState<SellerPayment[]>([]);
  const [meta, setMeta] = useState<SellerPaymentsMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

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

    getSellerPayments({
      q: debouncedSearch,
      paymentStatus: filters.paymentStatus,
      dateFrom: filters.dateFrom,
      dateTo: filters.dateTo,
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
            : "Unable to load seller payments",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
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
    (patch: Partial<SellerPaymentsFilterValues>) => {
      setFilters((current) => ({ ...current, ...patch }));
      setPage(1);
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setFilters(DEFAULT_SELLER_PAYMENT_FILTERS);
    setPage(1);
  }, []);

  const hasFilters = hasActiveSellerPaymentFilters(
    filters,
    debouncedSearch || search,
  );
  const initialLoading = loading && payments.length === 0 && !error;

  const columns: PaymentTableColumn<SellerPayment>[] = [
    {
      key: "transactionId",
      header: "Transaction ID",
      render: (payment) => (
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
            <CreditCard size={18} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p
              title={payment.transactionId}
              className="max-w-44 truncate font-mono text-xs font-semibold text-gray-900"
            >
              {payment.transactionId || "—"}
            </p>
            <p className="mt-0.5 text-[11px] text-gray-500">Order payment</p>
          </div>
        </div>
      ),
    },
    {
      key: "orderId",
      header: "Order ID",
      render: (payment) => (
        <p
          title={payment.orderId || undefined}
          className="max-w-32 truncate font-mono text-xs font-semibold text-gray-800"
        >
          {getDisplaySellerOrderId(payment)}
        </p>
      ),
    },
    {
      key: "product",
      header: "Product",
      render: (payment) => (
        <div className="flex items-center gap-3">
          {payment.productImage ? (
            <img
              src={payment.productImage}
              alt={payment.productTitle}
              className="h-10 w-10 shrink-0 rounded-xl border border-gray-100 object-cover"
            />
          ) : (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
              <Package size={16} aria-hidden="true" />
            </span>
          )}
          <p
            title={payment.productTitle}
            className="max-w-48 truncate text-sm font-semibold text-gray-800"
          >
            {payment.productTitle}
          </p>
        </div>
      ),
    },
    {
      key: "buyer",
      header: "Buyer",
      render: (payment) => (
        <div className="min-w-0">
          <p className="max-w-40 truncate text-sm font-medium text-gray-800">
            {payment.buyer.name}
          </p>
          <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
            {payment.buyer.email || "No email provided"}
          </p>
        </div>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      cellClassName: "whitespace-nowrap",
      render: (payment) => (
        <p className="text-sm font-semibold text-gray-900">
          {formatSellerPaymentAmount(payment.amount, payment.currency)}
        </p>
      ),
    },
    {
      key: "paymentStatus",
      header: "Payment Status",
      render: (payment) => (
        <PaymentStatusBadge status={payment.paymentStatus} />
      ),
    },
    {
      key: "paymentDate",
      header: "Payment Date",
      cellClassName: "whitespace-nowrap text-sm text-gray-600",
      render: (payment) =>
        formatSellerPaymentDate(payment.paymentDate ?? payment.createdAt),
    },
    {
      key: "actions",
      header: "Actions",
      headerClassName: "text-right",
      cellClassName: "text-right whitespace-nowrap",
      render: (payment) =>
        payment.orderId ? (
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="rounded-lg text-xs font-semibold text-leaf hover:bg-mint hover:text-leaf"
          >
            <Link href={`/dashboard/seller/sales/${payment.orderId}`}>
              View Order
              <ExternalLink size={13} aria-hidden="true" />
            </Link>
          </Button>
        ) : (
          <span className="text-xs text-gray-400">—</span>
        ),
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Seller Center
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            Payment History
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-gray-500">
            Track payments associated with your store&apos;s orders, buyer
            details, and settlement statuses.
          </p>
        </div>

        {!error && !initialLoading ? (
          <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
            <CreditCard size={17} className="text-leaf" aria-hidden="true" />
            {meta.total.toLocaleString("en-BD")}{" "}
            {meta.total === 1 ? "payment" : "payments"}
          </div>
        ) : null}
      </header>

      <PaymentFiltersBar
        idPrefix="seller-payments"
        ariaLabel="Search and filter seller payments"
        search={search}
        searchLabel="Search payments"
        searchPlaceholder="Transaction ID, order ID, product or buyer..."
        status={filters.paymentStatus}
        statusOptions={SELLER_PAYMENT_STATUS_OPTIONS}
        sort={filters.sort}
        sortOptions={SELLER_PAYMENT_SORT_OPTIONS}
        dateFrom={filters.dateFrom}
        dateTo={filters.dateTo}
        showDateRange
        helperText="Only payments linked to your own seller orders are displayed."
        hasActiveFilters={hasFilters}
        disabled={loading && initialLoading}
        onSearchChange={setSearch}
        onStatusChange={(value) =>
          handleFilterChange({
            paymentStatus: value as SellerPaymentStatusFilter,
          })
        }
        onSortChange={(value) =>
          handleFilterChange({ sort: value as SellerPaymentsSort })
        }
        onDateFromChange={(value) => handleFilterChange({ dateFrom: value })}
        onDateToChange={(value) => handleFilterChange({ dateTo: value })}
        onClear={clearFilters}
      />

      {initialLoading ? (
        <div
          aria-busy="true"
          aria-label="Loading seller payments"
          className="space-y-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
        >
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="h-14 animate-pulse rounded-xl bg-gray-100"
            />
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>
          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load payment history
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error}
          </p>
          <Button
            type="button"
            onClick={retry}
            className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw size={15} />
            Try again
          </Button>
        </div>
      ) : meta.total === 0 ? (
        <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-mint text-leaf">
            <CreditCard size={28} />
          </div>
          <h2 className="mt-4 text-lg font-bold text-gray-900">
            {hasFilters ? "No matching payments found" : "No payments yet"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {hasFilters
              ? "Try adjusting your search query, date range, or payment status filter."
              : "Payments from your completed and pending orders will appear here."}
          </p>
          {hasFilters ? (
            <Button
              type="button"
              variant="outline"
              onClick={clearFilters}
              className="mt-5 rounded-xl border-gray-200"
            >
              <RotateCcw size={14} />
              Clear all filters
            </Button>
          ) : null}
        </div>
      ) : (
        <section
          aria-label="Seller payment history"
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">
            <div>
              <h2 className="font-bold text-gray-900">Order Payments</h2>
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
            className={cn(
              "transition-opacity",
              loading && "pointer-events-none opacity-60",
            )}
          >
            <div className="hidden md:block">
              <PaymentDataTable
                data={payments}
                columns={columns}
                getRowKey={(payment) => payment.id}
                minWidthClassName="min-w-[1100px]"
                caption="Seller payment history with transaction ID, order ID, product, buyer, amount, payment status, payment date and actions"
              />
            </div>
            <SellerPaymentsCards payments={payments} />
          </div>

          <PaymentPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      )}
    </div>
  );
}
