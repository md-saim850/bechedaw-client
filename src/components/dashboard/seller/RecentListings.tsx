import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Package, Plus, Settings2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { formatBDT } from "./dashboard-format";
import type { SellerRecentListing } from "./dashboard-types";

interface RecentListingsProps {
  listings: SellerRecentListing[];
}

const listingStatusStyles: Record<string, string> = {
  approved: "bg-green-50 text-green-700",
  active: "bg-green-50 text-green-700",
  pending: "bg-amber-50 text-amber-700",
  sold: "bg-blue-50 text-blue-700",
  rejected: "bg-red-50 text-red-700",
  reserved: "bg-purple-50 text-purple-700",
};

export function RecentListings({ listings }: RecentListingsProps) {
  return (
    <section className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Recent Listings</h2>
          <p className="mt-1 text-sm text-gray-500">
            Your most recently created listings.
          </p>
        </div>

        <Link
          href="/dashboard/seller/listings"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition hover:underline"
        >
          Manage Listings
          <ArrowRight size={16} />
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-leaf">
            <Package size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-900">
            No listings yet
          </h3>
          <p className="mt-1 max-w-xs text-sm text-gray-500">
            Create your first listing to start reaching buyers.
          </p>
          <Link
            href="/dashboard/seller/listings/create"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-leaf px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf/90"
          >
            <Plus size={16} />
            Create Listing
          </Link>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {listings.map((listing) => (
            <div
              key={listing._id}
              className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-green-200 hover:bg-green-50/30"
            >
              {listing.image ? (
                <Image
                  src={listing.image}
                  alt={listing.title}
                  width={56}
                  height={56}
                  sizes="56px"
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                  <Package size={22} />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {listing.title}
                </p>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 font-semibold capitalize",
                      listingStatusStyles[listing.status] ??
                        "bg-gray-100 text-gray-600",
                    )}
                  >
                    {listing.status.replace(/_/g, " ")}
                  </span>

                  <span className="font-semibold text-leaf">
                    {formatBDT(listing.price)}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <Eye size={13} />
                    {listing.views} views
                  </span>
                </div>
              </div>

              <Link
                href="/dashboard/seller/listings"
                aria-label={`Manage ${listing.title}`}
                title="Manage listing"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-leaf hover:text-leaf"
              >
                <Settings2 size={16} />
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
