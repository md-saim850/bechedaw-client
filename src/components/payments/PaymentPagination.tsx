"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface PaymentPaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  itemLabel?: string;
  ariaLabel?: string;
  disabled?: boolean;
  onPageChange: (page: number) => void;
}

export function PaymentPagination({
  page,
  totalPages,
  total,
  limit,
  itemLabel = "payments",
  ariaLabel = "Payments pagination",
  disabled = false,
  onPageChange,
}: PaymentPaginationProps) {
  if (total <= 0) return null;

  const safeTotalPages = Math.max(1, totalPages);
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <nav
      aria-label={ariaLabel}
      className="flex flex-col gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <p className="text-xs text-gray-500">
        Showing{" "}
        <span className="font-semibold text-gray-800">
          {start}-{end}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-gray-800">
          {total.toLocaleString("en-BD")}
        </span>{" "}
        {itemLabel}
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onPageChange(page - 1)}
          disabled={disabled || page <= 1}
          className="h-9 rounded-lg border-gray-200 px-3 text-xs font-semibold text-gray-700"
        >
          <ChevronLeft size={15} aria-hidden="true" />
          Previous
        </Button>

        <span className="px-2 text-xs font-semibold text-gray-600">
          Page {page} of {safeTotalPages}
        </span>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onPageChange(page + 1)}
          disabled={disabled || page >= safeTotalPages}
          className="h-9 rounded-lg border-gray-200 px-3 text-xs font-semibold text-gray-700"
        >
          Next
          <ChevronRight size={15} aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}
