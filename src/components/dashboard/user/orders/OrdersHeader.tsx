import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

export function OrdersHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2">
          <ShoppingBag className="text-leaf" size={24} />
          <h1 className="text-2xl font-bold text-gray-900">
            My Orders
          </h1>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          Track, manage and review all your marketplace purchases.
        </p>
      </div>

      <Link
        href="/"
        className="flex w-fit items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
      >
        Explore Marketplace
        <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}