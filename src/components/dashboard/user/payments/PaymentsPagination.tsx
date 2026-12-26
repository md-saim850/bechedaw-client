"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface PaymentsPaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  disabled?: boolean;
  onPageChange: (page: number) => void;
}

type PageItem = number | "ellipsis";

function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, totalPages, page - 1, page, page + 1]);
  const sorted = Array.from(pages)
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b);

  const items: PageItem[] = [];
  let previous: number | null = null;
  for (const value of sorted) {
    if (previous !== null) {
      const gap = value - previous;
      if (gap === 2) items.push(previous + 1);
      else if (gap > 2) items.push("ellipsis");
    }
    items.push(value);
    previous = value;
  }
  return items;
}

export function PaymentsPagination({
  page,
  totalPages,
  total,
  limit,
  disabled = false,
  onPageChange,
}: PaymentsPaginationProps) {
  if (total === 0) return null;

  const safeLimit = Math.max(1, limit);
  const from = Math.min(total, (page - 1) * safeLimit + 1);
  const to = Math.min(total, page * safeLimit);
  const pageItems = getPageItems(page, Math.max(1, totalPages));
  const canGoPrevious = page > 1 && !disabled;
  const canGoNext = page < totalPages && !disabled;

  return (
    <nav
      aria-label="Payment history pagination"
      className="flex flex-col gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <p className="text-xs text-gray-500">
        Showing{" "}
        <span className="font-semibold text-gray-700">{from}</span>–
        <span className="font-semibold text-gray-700">{to}</span> of{" "}
        <span className="font-semibold text-gray-700">{total}</span>{" "}
        {total === 1 ? "payment" : "payments"}
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={!canGoPrevious}
          aria-label="Previous page"
          className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-gray-200 px-2.5 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-gray-600"
        >
          <ChevronLeft size={15} aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {pageItems.map((item, index) =>
          typeof item === "number" ? (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              disabled={disabled}
              aria-current={item === page ? "page" : undefined}
              aria-label={`Page ${item}`}
              className={cn(
                "h-9 min-w-9 rounded-lg border px-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
                item === page
                  ? "border-leaf bg-leaf text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-leaf hover:text-leaf",
              )}
            >
              {item}
            </button>
          ) : (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="px-1 text-xs font-semibold text-gray-400"
            >
              …
            </span>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={!canGoNext}
          aria-label="Next page"
          className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-gray-200 px-2.5 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-gray-600"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
