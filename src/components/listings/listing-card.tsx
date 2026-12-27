import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/types/listing";

const CONDITION_LABELS: Record<string, string> = {
  new: "New",
  "like-new": "Like New",
  used: "Used",
  refurbished: "Refurbished",
};

function formatCondition(condition?: string) {
  if (!condition) return "Condition unavailable";

  return (
    CONDITION_LABELS[condition] ??
    condition
      .split(/[-_ ]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")
  );
}

export function ListingCard({ listing }: { listing: Listing }) {
  const price = Number.isFinite(listing.price) ? listing.price : 0;
  const image = listing.images?.[0];

  return (
    <Link
      href={`/listing/${listing._id}`}
      aria-label={`View details for ${listing.title}`}
      className="group block overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:-translate-y-1 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2"
    >
      <article>
        <div className="aspect-[4/3] overflow-hidden bg-mint">
          {image ? (
            <Image
              width={300}
              height={300}
              src={image}
              alt={listing.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-medium text-gray-400">
              No image available
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-leaf">
              {formatCondition(listing.condition)}
            </span>
            <span className="truncate text-xs text-gray-500">
              {listing.location?.trim() || "Location not specified"}
            </span>
          </div>

          <h3 className="mt-3 line-clamp-1 font-bold text-ink">
            {listing.title}
          </h3>

          <p className="mt-2 text-lg font-black text-ink">
            ৳{price.toLocaleString("en-BD")}
          </p>

          <span className="mt-4 inline-flex text-sm font-semibold text-leaf">
            View details →
          </span>
        </div>
      </article>
    </Link>
  );
}
