import Link from "next/link";

import { ListingGrid } from "@/components/listings/listing-grid";
import { MotionReveal } from "./MotionReveal";

export function FeaturedListings() {
  return (
    <section id="featured-listings" className="bg-white py-16">
      <div className="container">
        <MotionReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-leaf">
                Handpicked for you
              </p>
              <h2 className="mt-2 text-3xl font-bold text-ink">
                Featured Listings
              </h2>
            </div>

            <Link
              href="/browse"
              className="text-sm font-semibold text-leaf transition hover:underline"
            >
              Browse all →
            </Link>
          </div>

          <div className="mt-8">
            <ListingGrid featured />
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
