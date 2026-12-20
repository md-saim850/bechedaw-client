import Link from "next/link";
import { ArrowUpRight, HeartOff } from "lucide-react";

export function WishlistEmpty() {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-leaf">
        <HeartOff size={30} />
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900">
        Your wishlist is empty
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        Save products you love and they will appear here, ready for you to
        revisit whenever you are.
      </p>

      <Link
        href="/"
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
      >
        Explore Marketplace
        <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}
