import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Listing } from "@/types/listing";

const CONDITION_LABELS: Record<string, string> = {
  new: "New",
  "like-new": "Like New",
  used: "Used",
  refurbished: "Refurbished",
};

function formatCondition(condition?: string) {
  if (!condition) return "Used";

  return (
    CONDITION_LABELS[condition] ??
    condition
      .split(/[-_ ]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")
  );
}

function getCategoryName(category: Listing["category"]): string | null {
  if (!category) return null;
  if (typeof category === "string") return category.trim() || null;
  return category.name?.trim() || null;
}

export function ListingCard({ listing }: { listing: Listing }) {
  const price = Number.isFinite(listing.price) ? listing.price : 0;
  const image = listing.images?.[0];
  const categoryName = getCategoryName(listing.category);

  return (
    <Link
      href={`/listing/${listing._id}`}
      aria-label={`View details for ${listing.title}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition duration-200 hover:-translate-y-1 hover:border-leaf/25 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2"
    >
      <article className="flex flex-1 flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-mint">
          {image ? (
            <Image
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              src={image}
              alt={listing.title}
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-medium text-gray-400">
              No image available
            </div>
          )}

          {categoryName && (
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm backdrop-blur-sm">
              {categoryName}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-leaf">
              {formatCondition(listing.condition)}
            </span>
            <span className="inline-flex items-center gap-1 truncate text-xs text-gray-500">
              <MapPin size={12} className="shrink-0 text-gray-400" />
              <span className="truncate">
                {listing.location?.trim() || "Location not specified"}
              </span>
            </span>
          </div>

          <h3 className="mt-3 line-clamp-1 font-bold text-ink">
            {listing.title}
          </h3>

          {listing.description?.trim() && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-500">
              {listing.description.trim()}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between pt-4">
            <p className="text-lg font-black text-ink">
              ৳{price.toLocaleString("en-BD")}
            </p>

            <span className="inline-flex text-sm font-semibold text-leaf transition group-hover:translate-x-0.5">
              View Details →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
