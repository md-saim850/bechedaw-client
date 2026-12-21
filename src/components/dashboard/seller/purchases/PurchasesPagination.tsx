import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { getResultRange } from "../listings/listing-utils";

interface PurchasesPaginationProps {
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
  sorted.forEach((value, index) => {
    const previous = sorted[index - 1];
    if (previous !== undefined && value - previous > 1) {
      items.push(value - previous === 2 ? previous + 1 : "ellipsis");
    }
    items.push(value);
  });

  return items;
}

export function PurchasesPagination({
  page,
  totalPages,
  total,
  limit,
  disabled = false,
  onPageChange,
}: PurchasesPaginationProps) {
  if (total === 0) return null;

  const { from, to } = getResultRange(page, limit, total);
  const pageItems = getPageItems(page, totalPages);
  const canGoPrevious = page > 1 && !disabled;
  const canGoNext = page < totalPages && !disabled;

  return (
    <nav
      aria-label="Purchases pagination"
      className="flex flex-col gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <p className="text-xs text-gray-500">
        Showing{" "}
        <span className="font-semibold text-gray-700">{from}</span>–
        <span className="font-semibold text-gray-700">{to}</span> of{" "}
        <span className="font-semibold text-gray-700">{total}</span>{" "}
        {total === 1 ? "purchase" : "purchases"}
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={!canGoPrevious}
          aria-label="Previous page"
          className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-gray-200 px-2.5 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={15} />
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
          className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-gray-200 px-2.5 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={15} />
        </button>
      </div>
    </nav>
  );
}
