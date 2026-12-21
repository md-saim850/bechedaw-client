import Link from "next/link";
import { PackagePlus, RotateCcw, SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EmptyListingsStateProps {
  variant: "empty" | "no-results";
  onClearFilters?: () => void;
}

export function EmptyListingsState({
  variant,
  onClearFilters,
}: EmptyListingsStateProps) {
  const isNoResults = variant === "no-results";

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-4 py-14 text-center shadow-sm sm:px-8">
      <div
        className={
          isNoResults
            ? "flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600"
            : "flex h-16 w-16 items-center justify-center rounded-2xl bg-mint text-leaf"
        }
      >
        {isNoResults ? (
          <SearchX size={30} aria-hidden="true" />
        ) : (
          <PackagePlus size={30} aria-hidden="true" />
        )}
      </div>

      <h2 className="mt-4 text-lg font-bold text-gray-900">
        {isNoResults ? "No listings match your filters" : "No listings yet"}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
        {isNoResults
          ? "Try a different search term, status, category or sort option to find the listing you are looking for."
          : "Create your first listing to start reaching buyers on the marketplace. Your listings will appear here for management."}
      </p>

      <div className="mt-5">
        {isNoResults ? (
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
            href="/dashboard/seller/listings/create"
            className="inline-flex items-center gap-2 rounded-xl bg-leaf px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf/90"
          >
            <PackagePlus size={16} />
            Create Listing
          </Link>
        )}
      </div>
    </div>
  );
}
