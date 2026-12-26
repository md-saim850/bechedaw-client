"use client";

import {
  AlertTriangle,
  CreditCard,
  RotateCcw,
  SearchX,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export function PaymentsSkeleton() {
  return (
    <div
      className="space-y-4"
      role="status"
      aria-live="polite"
      aria-label="Loading payment history"
    >
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="h-10 w-full animate-pulse rounded-xl bg-gray-100" />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="h-10 animate-pulse rounded-xl bg-gray-100" />
          <div className="h-10 animate-pulse rounded-xl bg-gray-100" />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <div className="h-5 w-44 animate-pulse rounded-full bg-gray-100" />
          <div className="mt-2 h-3 w-64 animate-pulse rounded-full bg-gray-100" />
        </div>
        <div className="divide-y divide-gray-100">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4 px-5 py-4">
              <div className="h-10 w-10 animate-pulse rounded-xl bg-gray-100" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-40 animate-pulse rounded-full bg-gray-100" />
                <div className="h-3 w-56 animate-pulse rounded-full bg-gray-100" />
              </div>
              <div className="h-4 w-20 animate-pulse rounded-full bg-gray-100" />
              <div className="h-7 w-24 animate-pulse rounded-full bg-gray-100" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading payment history</span>
    </div>
  );
}

interface PaymentsEmptyStateProps {
  hasFilters: boolean;
  onClearFilters?: () => void;
}

export function PaymentsEmptyState({
  hasFilters,
  onClearFilters,
}: PaymentsEmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-mint text-leaf">
        {hasFilters ? (
          <SearchX size={30} aria-hidden="true" />
        ) : (
          <CreditCard size={30} aria-hidden="true" />
        )}
      </div>

      <h2 className="mt-4 text-lg font-bold text-gray-900">
        {hasFilters ? "No payments match your filters" : "No payments yet"}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        {hasFilters
          ? "Try a different search term, payment status or sort order to find your transaction."
          : "Your completed and pending purchase payments will appear here once you start a checkout."}
      </p>

      {hasFilters && onClearFilters ? (
        <Button
          type="button"
          variant="outline"
          onClick={onClearFilters}
          className="mt-5 rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Clear all filters
        </Button>
      ) : null}
    </div>
  );
}

interface PaymentsErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function PaymentsErrorState({
  message,
  onRetry,
}: PaymentsErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
        <AlertTriangle size={30} aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-lg font-bold text-gray-900">
        Couldn&apos;t load payment history
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">{message}</p>
      <Button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
      >
        <RotateCcw size={15} aria-hidden="true" />
        Try again
      </Button>
    </div>
  );
}
