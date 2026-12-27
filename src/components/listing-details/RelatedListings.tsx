import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { ListingCard } from "@/components/listings/listing-card";
import type { Listing } from "@/types/listing";

interface RelatedListingsProps {
  listings: Listing[];
}

export default function RelatedListings({ listings }: RelatedListingsProps) {
  const items = Array.isArray(listings) ? listings : [];

  return (
    <section className="space-y-5" aria-labelledby="related-listings-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
            Keep exploring
          </p>
          <h2
            id="related-listings-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-ink"
          >
            Related listings
          </h2>
        </div>

        <Link
          href="/browse"
          className="text-sm font-semibold text-leaf hover:underline"
        >
          Browse all listings →
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-black/10 bg-white px-6 py-10 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-mint text-leaf">
            <PackageSearch size={22} aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-ink">No related listings yet</p>
            <p className="mt-1 text-sm text-gray-500">
              Try browsing other categories to discover more pre-loved finds.
            </p>
          </div>
          <Link
            href="/browse"
            className="mt-1 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-leaf"
          >
            Browse listings
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <ListingCard key={item._id} listing={item} />
          ))}
        </div>
      )}
    </section>
  );
}
