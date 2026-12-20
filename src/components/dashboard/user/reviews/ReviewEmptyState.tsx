import Link from "next/link";
import { ArrowUpRight, ShoppingBag, StarOff } from "lucide-react";

export function ReviewEmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-leaf">
        <StarOff size={30} />
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900">
        No reviews yet
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        You haven&apos;t reviewed any delivered orders yet. Once an order is
        delivered, share your experience to help other buyers on Bechedaw.
      </p>

      <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
        <Link
          href="/dashboard/user/orders"
          className="inline-flex items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
        >
          <ShoppingBag size={17} />
          View My Orders
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-leaf hover:text-leaf"
        >
          Explore Marketplace
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </div>
  );
}
