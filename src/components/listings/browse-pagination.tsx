import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { PublicListingsMeta } from "@/lib/listings";

interface BrowsePaginationProps {
  meta: PublicListingsMeta;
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
      if (gap === 2) {
        items.push(previous + 1);
      } else if (gap > 2) {
        items.push("ellipsis");
      }
    }
    items.push(value);
    previous = value;
  }

  return items;
}

export function BrowsePagination({
  meta,
  disabled = false,
  onPageChange,
}: BrowsePaginationProps) {
  if (meta.total === 0) return null;

  const from = (meta.page - 1) * meta.limit + 1;
  const to = Math.min(meta.total, meta.page * meta.limit);
  const pageItems = getPageItems(meta.page, meta.totalPages);
  const canGoPrevious = meta.hasPreviousPage && meta.page > 1 && !disabled;
  const canGoNext =
    meta.hasNextPage && meta.page < meta.totalPages && !disabled;

  return (
    <nav
      aria-label="Listings pagination"
      className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white px-4 py-4 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <p className="text-xs text-gray-500 sm:text-sm">
        Showing{" "}
        <span className="font-semibold text-ink">
          {from <= meta.total ? from : 0}
        </span>
        –
        <span className="font-semibold text-ink">
          {from <= meta.total ? to : 0}
        </span>{" "}
        of <span className="font-semibold text-ink">{meta.total}</span>{" "}
        {meta.total === 1 ? "listing" : "listings"}
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(meta.page - 1)}
          disabled={!canGoPrevious}
          aria-label="Previous page"
          className="inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-gray-200 px-3 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-gray-600"
        >
          <ChevronLeft size={15} />
          <span>Previous</span>
        </button>

        {pageItems.map((item, index) =>
          typeof item === "number" ? (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              disabled={disabled}
              aria-current={item === meta.page ? "page" : undefined}
              aria-label={`Page ${item}`}
              className={cn(
                "h-9 min-w-9 rounded-xl border px-2.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
                item === meta.page
                  ? "border-leaf bg-leaf text-white shadow-sm"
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
          onClick={() => onPageChange(meta.page + 1)}
          disabled={!canGoNext}
          aria-label="Next page"
          className="inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-gray-200 px-3 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-gray-600"
        >
          <span>Next</span>
          <ChevronRight size={15} />
        </button>
      </div>
    </nav>
  );
}
