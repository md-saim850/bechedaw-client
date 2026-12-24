import { CreditCard, RotateCcw, SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EmptyTransactionsStateProps {
  variant: "empty" | "no-results";
  onClearFilters?: () => void;
}

export function EmptyTransactionsState({
  variant,
  onClearFilters,
}: EmptyTransactionsStateProps) {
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
          <CreditCard size={30} aria-hidden="true" />
        )}
      </div>

      <h2 className="mt-4 text-lg font-bold text-gray-900">
        {isNoResults ? "No transactions match your filters" : "No transactions yet"}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500">
        {isNoResults
          ? "Try a different transaction ID, order ID, buyer, seller, payment status or date range."
          : "Payment records created during checkout will appear here for reconciliation and revenue tracking."}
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
