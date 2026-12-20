"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  Eye,
  ImageOff,
  Loader2,
  MapPin,
  ShoppingCart,
  Store,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { WishlistItem } from "./types";
import {
  formatCategoryLabel,
  formatConditionLabel,
  formatDate,
  formatTaka,
  formatUnavailableReason,
} from "./wishlist-utils";

interface WishlistCardProps {
  item: WishlistItem;
  removing: boolean;
  buying: boolean;
  onRemove: (item: WishlistItem) => void;
  onBuyNow: (item: WishlistItem) => void;
}

export function WishlistCard({
  item,
  removing,
  buying,
  onRemove,
  onBuyNow,
}: WishlistCardProps) {
  const listing = item.listing;
  const title = listing?.title ?? "Listing removed";
  const image = listing?.images?.[0];
  const available = item.available;
  const busy = removing || buying;

  const originalPrice =
    listing &&
    typeof listing.originalPrice === "number" &&
    listing.originalPrice > listing.price
      ? listing.originalPrice
      : null;

  return (
    <article
      aria-busy={busy}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md",
        removing && "opacity-60",
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-mint">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
            className={cn(
              "object-cover transition duration-300 group-hover:scale-105",
              !available &&
                "opacity-60 grayscale group-hover:scale-100",
            )}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-gray-400">
            <ImageOff size={30} />
            <span className="text-xs font-medium">No image available</span>
          </div>
        )}

        <span
          className={cn(
            "absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm",
            available ? "bg-white/95 text-leaf" : "bg-gray-900/80 text-white",
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              available ? "bg-leaf" : "bg-white/70",
            )}
          />
          {available
            ? "Available"
            : formatUnavailableReason(item.unavailableReason)}
        </span>

        {listing && (
          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-gray-700 shadow-sm">
            {formatConditionLabel(listing.condition)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="truncate font-semibold uppercase tracking-wide text-leaf">
            {listing
              ? formatCategoryLabel(listing.categoryId)
              : "Unavailable"}
          </span>

          <span className="inline-flex shrink-0 items-center gap-1 text-gray-400">
            <CalendarDays size={13} />
            {formatDate(item.addedAt)}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 min-h-[2.75rem] text-base font-bold text-gray-900">
          {title}
        </h3>

        {listing ? (
          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="text-xl font-black text-gray-900">
              {formatTaka(listing.price)}
            </span>

            {originalPrice !== null && (
              <span className="text-sm text-gray-400 line-through">
                {formatTaka(originalPrice)}
              </span>
            )}
          </div>
        ) : (
          <p className="mt-2 text-sm font-medium text-gray-400">
            Price unavailable
          </p>
        )}

        <div className="mt-3 space-y-1.5 text-xs text-gray-500">
          <p className="flex items-center gap-1.5">
            <Store size={14} className="shrink-0 text-gray-400" />
            <span className="truncate">
              {listing?.seller?.name ?? "Seller unavailable"}
            </span>

            {listing?.seller?.isVerified && (
              <span className="rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-semibold text-leaf">
                Verified
              </span>
            )}
          </p>

          <p className="flex items-center gap-1.5">
            <MapPin size={14} className="shrink-0 text-gray-400" />
            <span className="truncate">
              {listing?.location || "Location unavailable"}
            </span>
          </p>
        </div>

        {!available && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">
            {item.unavailableReason === "deleted"
              ? "This listing has been removed from the marketplace."
              : `This item is currently ${formatUnavailableReason(
                  item.unavailableReason,
                ).toLowerCase()} and cannot be purchased.`}
          </p>
        )}

        <div className="mt-auto space-y-2 pt-4">
          {available && listing ? (
            <Button
              type="button"
              onClick={() => onBuyNow(item)}
              disabled={busy}
              className="w-full rounded-xl bg-leaf text-white hover:bg-leaf/90"
            >
              {buying ? (
                <Loader2 className="animate-spin" />
              ) : (
                <ShoppingCart />
              )}
              {buying ? "Starting checkout..." : "Buy Now"}
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              disabled
              className="w-full rounded-xl border-gray-200 bg-gray-50 text-gray-400"
            >
              Buy Now
            </Button>
          )}

          <div className="flex gap-2">
            {available && listing ? (
              <Button
                asChild
                variant="outline"
                className="flex-1 rounded-xl border-gray-200 text-gray-700 hover:bg-green-50 hover:text-leaf"
              >
                <Link href={`/listing/${listing._id}`}>
                  <Eye />
                  View Details
                </Link>
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                disabled
                className="flex-1 rounded-xl border-gray-200 text-gray-400"
              >
                <Eye />
                View Details
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={() => onRemove(item)}
              disabled={busy}
              aria-label={`Remove ${title} from wishlist`}
              className="rounded-xl border-gray-200 px-3 text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              {removing ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Trash2 />
              )}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
