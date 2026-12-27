import { Suspense } from "react";
import type { Metadata } from "next";

import { BrowseListings } from "@/components/listings/browse-listings";

export const metadata: Metadata = {
  title: "Browse Listings | Bechedaw",
  description:
    "Search, filter, and browse quality pre-owned products on Bechedaw.",
};

function BrowseLoadingFallback() {
  return (
    <div
      className="space-y-6"
      aria-busy="true"
      aria-label="Loading browse page"
    >
      <div className="h-40 animate-pulse rounded-2xl border border-black/5 bg-white" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="overflow-hidden rounded-2xl border border-black/5 bg-white p-3"
          >
            <div className="aspect-[4/3] animate-pulse rounded-xl bg-gray-100" />
            <div className="mt-4 h-4 w-1/3 animate-pulse rounded bg-gray-100" />
            <div className="mt-3 h-5 w-4/5 animate-pulse rounded bg-gray-100" />
            <div className="mt-4 h-5 w-1/2 animate-pulse rounded bg-gray-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BrowsePage() {
  return (
    <section className="container py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-leaf">
        Marketplace
      </p>
      <h1 className="mt-2 text-4xl font-bold text-ink">
        Browse pre-loved finds
      </h1>
      <p className="mt-3 text-gray-600">
        Search community listings, narrow by category, price, condition, or
        location, and discover something useful.
      </p>
      <div className="mt-8">
        <Suspense fallback={<BrowseLoadingFallback />}>
          <BrowseListings />
        </Suspense>
      </div>
    </section>
  );
}
