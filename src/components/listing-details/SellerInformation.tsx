"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  CalendarDays,
  List,
  MapPin,
  Phone,
  Store,
} from "lucide-react";

import { getInitials } from "@/components/checkout/checkout-utils";
import { ReviewStars } from "@/components/dashboard/user/reviews/ReviewStars";
import { Button } from "@/components/ui/button";
import type { Seller } from "@/types/listing";

interface SellerInformationProps {
  seller: Seller | null;
  disabled?: boolean;
}

function formatMemberSince(value?: string) {
  if (!value) return "Member since unavailable";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Member since unavailable";

  return `Member since ${date.toLocaleDateString("en-BD", {
    month: "long",
    year: "numeric",
  })}`;
}

export default function SellerInformation({
  seller,
  disabled = false,
}: SellerInformationProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [seller?.image]);

  if (!seller) {
    return (
      <section
        aria-labelledby="seller-information-heading"
        className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft"
      >
        <h2
          id="seller-information-heading"
          className="flex items-center gap-2 text-lg font-semibold text-ink"
        >
          <Store size={19} className="text-leaf" aria-hidden="true" />
          Seller Information
        </h2>

        <div className="mt-4 flex flex-col items-center gap-2 rounded-xl border border-dashed border-black/10 bg-paper px-4 py-6 text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-mint text-leaf">
            <Store size={20} aria-hidden="true" />
          </span>
          <p className="text-sm font-semibold text-ink">
            Seller details unavailable
          </p>
          <p className="text-xs leading-5 text-gray-500">
            This seller has not shared a public profile yet. Check back soon.
          </p>
        </div>
      </section>
    );
  }

  const sellerName = seller.name?.trim() || "Bechedaw seller";
  const sellerImage =
    seller.image && !imageFailed ? seller.image : null;
  const rating =
    typeof seller.rating === "number" && Number.isFinite(seller.rating)
      ? seller.rating
      : null;
  const reviewCount =
    typeof seller.reviewCount === "number" &&
    Number.isFinite(seller.reviewCount) &&
    seller.reviewCount > 0
      ? seller.reviewCount
      : null;
  const sellerLocation = seller.location?.trim() || null;
  const sellerId = seller._id?.trim();
  const phone = seller.phone?.trim();
  const canContact = Boolean(phone) && !disabled;

  return (
    <section
      aria-labelledby="seller-information-heading"
      className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft"
    >
      <h2
        id="seller-information-heading"
        className="flex items-center gap-2 text-lg font-semibold text-ink"
      >
        <Store size={19} className="text-leaf" aria-hidden="true" />
        Seller Information
      </h2>

      <div className="mt-4 flex items-start gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-mint">
          {sellerImage ? (
            <Image
              src={sellerImage}
              alt={sellerName}
              fill
              sizes="56px"
              className="object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-sm font-bold text-leaf">
              {getInitials(sellerName)}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="break-words font-semibold text-ink">
              {sellerName}
            </h3>

            {seller.isVerified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-[11px] font-semibold text-leaf">
                <BadgeCheck size={13} aria-hidden="true" />
                Verified
              </span>
            )}
          </div>

          {rating !== null ? (
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <ReviewStars rating={rating} size={14} showValue />
              {reviewCount !== null && (
                <span className="text-xs text-gray-500">
                  ({reviewCount.toLocaleString("en-BD")}{" "}
                  {reviewCount === 1 ? "review" : "reviews"})
                </span>
              )}
            </div>
          ) : (
            <p className="mt-1 text-xs text-gray-500">
              {seller.isVerified ? "Verified seller" : "Community seller"}
            </p>
          )}
        </div>
      </div>

      <dl className="mt-4 space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <CalendarDays
            size={15}
            className="shrink-0 text-leaf"
            aria-hidden="true"
          />
          <dt className="sr-only">Member since</dt>
          <dd>{formatMemberSince(seller.createdAt)}</dd>
        </div>

        <div className="flex items-center gap-2">
          <MapPin
            size={15}
            className="shrink-0 text-leaf"
            aria-hidden="true"
          />
          <dt className="sr-only">Seller location</dt>
          <dd className="min-w-0 break-words">
            {sellerLocation ?? "Location not specified"}
          </dd>
        </div>
      </dl>

      <div className="mt-5 grid gap-2">
        {canContact && phone ? (
          <Button
            asChild
            className="w-full bg-leaf text-white hover:bg-leaf/90"
          >
            <a href={`tel:${phone}`} aria-label={`Contact ${sellerName}`}>
              <Phone aria-hidden="true" />
              Contact seller
            </a>
          </Button>
        ) : (
          <Button
            type="button"
            className="w-full bg-leaf text-white hover:bg-leaf/90"
            disabled
          >
            <Phone aria-hidden="true" />
            Contact seller
          </Button>
        )}

        {sellerId ? (
          <Button
            asChild
            variant="outline"
            className="w-full border-black/10 text-ink hover:bg-paper hover:text-leaf"
          >
            <Link
              href={`/browse?sellerId=${encodeURIComponent(sellerId)}`}
              aria-label={`View other listings from ${sellerName}`}
            >
              <List aria-hidden="true" />
              View seller&apos;s other listings
            </Link>
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            className="w-full border-black/10 text-ink"
            disabled
          >
            <List aria-hidden="true" />
            View seller&apos;s other listings
          </Button>
        )}
      </div>

      {disabled && (
        <p className="mt-3 rounded-lg bg-paper px-3 py-2 text-xs text-gray-500">
          Contact is unavailable for this listing.
        </p>
      )}
    </section>
  );
}
