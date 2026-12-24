import { RotateCcw, SearchX, Store } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EmptySellersStateProps {
  variant: "empty" | "no-results";
  onClearFilters?: () => void;
}

export function EmptySellersState({
  variant,
  onClearFilters,
}: EmptySellersStateProps) {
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
          <Store size={30} aria-hidden="true" />
        )}
      </div>

      <h2 className="mt-4 text-lg font-bold text-gray-900">
        {isNoResults ? "No sellers match your filters" : "No sellers yet"}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
        {isNoResults
          ? "Try a different business name, owner, email, phone number, or seller status."
          : "Seller accounts and applications will appear here once users apply to open a store."}
      </p>

      {isNoResults && onClearFilters ? (
        <Button
          type="button"
          variant="outline"
          onClick={onClearFilters}
          className="mt-5 rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:bg-green-50 hover:text-leaf"
        >
          <RotateCcw size={15} />
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}
