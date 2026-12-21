import Link from "next/link";
import { RotateCcw, SearchX, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";

interface PurchaseEmptyStateProps {
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function PurchaseEmptyState({
  hasActiveFilters,
  onClearFilters,
}: PurchaseEmptyStateProps) {
  return (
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
        {hasActiveFilters ? "No purchases match your filters" : "No purchases yet"}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
        {hasActiveFilters
          ? "Try a different order ID, product name, payment status, order status or date to find the purchase you are looking for."
          : "Orders you place with other sellers will appear here. Your purchases stay separate from the sales you make as a seller."}
      </p>

      <div className="mt-5">
        {hasActiveFilters ? (
          <Button
            type="button"
            variant="outline"
            onClick={onClearFilters}
            className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:bg-green-50 hover:text-leaf"
          >
            <RotateCcw size={15} />
            Clear all filters
          </Button>
        ) : (
          <Link
            href="/browse"
            className="inline-flex items-center gap-2 rounded-xl bg-leaf px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf/90"
          >
            <ShoppingBag size={16} />
            Browse Marketplace
          </Link>
        )}
      </div>
    </div>
  );
}
