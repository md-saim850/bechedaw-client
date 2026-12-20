import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ImageOff, ReceiptText } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Review } from "./types";
import { ReviewStars } from "./ReviewStars";

interface ReviewCardProps {
  review: Review;
}

const STATUS_STYLES: Record<string, string> = {
  approved: "bg-green-50 text-leaf",
  published: "bg-green-50 text-leaf",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-600",
};

const STATUS_LABELS: Record<string, string> = {
  approved: "Approved",
  published: "Published",
  pending: "Pending",
  rejected: "Rejected",
};

function formatStatusLabel(status: string): string {
  if (!status) return "Unknown";
  return (
    STATUS_LABELS[status] ??
    status.charAt(0).toUpperCase() + status.slice(1).replace(/[-_]/g, " ")
  );
}

function formatReviewDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ReviewCard({ review }: ReviewCardProps) {
  const listing = review.listing;
  const image = listing?.images?.[0];
  const title = listing?.title ?? "Listing unavailable";

  const statusStyle =
    STATUS_STYLES[review.status] ?? "bg-gray-100 text-gray-600";

  const orderNumber = review.order?.orderNumber;
  const shortOrderId = review.orderId.slice(-8).toUpperCase();
  const orderLabel = orderNumber ? orderNumber : shortOrderId;

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-mint sm:h-24 sm:w-24">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, 96px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-gray-400">
              <ImageOff size={26} />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              {listing ? (
                <Link
                  href={`/listing/${listing._id}`}
                  className="line-clamp-2 font-bold text-gray-900 transition hover:text-leaf"
                >
                  {listing.title}
                </Link>
              ) : (
                <p className="font-bold text-gray-500">{title}</p>
              )}

              <p
                className="mt-1 inline-flex items-center gap-1 text-xs text-gray-400"
                title={review.orderId}
              >
                <ReceiptText size={13} />
                Order #{orderLabel}
              </p>
            </div>

            <span
              className={cn(
                "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                statusStyle,
              )}
            >
              {formatStatusLabel(review.status)}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <ReviewStars rating={review.rating} showValue />

            <span className="text-gray-300">•</span>

            <span className="inline-flex items-center gap-1 text-xs text-gray-400">
              <CalendarDays size={13} />
              {formatReviewDate(review.createdAt)}
            </span>
          </div>

          {review.comment?.trim() ? (
            <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-gray-600">
              {review.comment.trim()}
            </p>
          ) : (
            <p className="mt-3 text-sm italic text-gray-400">
              No comment provided.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
