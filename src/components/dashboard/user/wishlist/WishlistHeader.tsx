import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";

interface WishlistHeaderProps {
  totalCount?: number;
}

export function WishlistHeader({ totalCount }: WishlistHeaderProps) {
  return (
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-leaf">
          <Heart size={22} />
        </span>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-bold text-gray-900">My Wishlist</h2>

            {typeof totalCount === "number" && (
              <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-leaf">
                {totalCount} {totalCount === 1 ? "item" : "items"}
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Manage your saved products.
          </p>
        </div>
      </div>

      <Link
        href="/"
        className="flex w-fit items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
      >
        Explore Marketplace
        <ArrowUpRight size={17} />
      </Link>
    </section>
  );
}
