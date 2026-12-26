"use client";

import { useState } from "react";
import { Eye, ImageOff, Package, Star, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ReviewStars } from "@/components/dashboard/user/reviews/ReviewStars";
import { cn } from "@/lib/utils";
import type { AdminReview } from "./types";

interface ReviewsTableProps {
  reviews: AdminReview[];
  disabled?: boolean;
  onView: (review: AdminReview) => void;
  onRemove: (review: AdminReview) => void;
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

function getOrderLabel(review: AdminReview): string {
  if (review.order?.orderNumber) return review.order.orderNumber;
  const shortId = review.orderId.slice(-8).toUpperCase();
  return `#${shortId || "Unavailable"}`;
}

function ListingThumbnail({ review }: { review: AdminReview }) {
  const [imageFailed, setImageFailed] = useState(false);
  const image = review.listing?.image ?? null;
  const title = review.listing?.title ?? "Listing unavailable";

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
      {image && !imageFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={title}
          className="h-12 w-12 object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : image ? (
        <ImageOff size={19} aria-hidden="true" />
      ) : (
        <Package size={19} aria-hidden="true" />
      )}
    </div>
  );
}

function StatusBadge({ review }: { review: AdminReview }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        review.removed
          ? "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200"
          : "bg-green-50 text-leaf",
      )}
    >
      {review.removed ? "Removed" : "Active"}
    </span>
  );
}

export function ReviewsTable({
  reviews,
  disabled = false,
  onView,
  onRemove,
}: ReviewsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1120px] text-left">
        <caption className="sr-only">
          All platform reviews with reviewer, seller, listing, rating, status,
          submission date and moderation actions
        </caption>
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th scope="col" className="rounded-l-xl px-4 py-3">
              Reviewer
            </th>
            <th scope="col" className="px-4 py-3">
              Seller
            </th>
            <th scope="col" className="px-4 py-3">
              Listing
            </th>
            <th scope="col" className="px-4 py-3">
              Rating
            </th>
            <th scope="col" className="px-4 py-3">
              Status
            </th>
            <th scope="col" className="px-4 py-3">
              Submitted
            </th>
            <th scope="col" className="rounded-r-xl px-4 py-3 text-right">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {reviews.map((review) => {
            const sellerName =
              review.seller.businessName || review.seller.name || "Unknown seller";
            const removeTitle = review.removed
              ? "Review has already been removed"
              : "Remove review";

            return (
              <tr
                key={review._id}
                className={cn(
                  "border-b border-gray-100 last:border-0 hover:bg-gray-50/70",
                  review.removed && "bg-red-50/30",
                )}
              >
                <td className="px-4 py-4">
                  <div className="min-w-0">
                    <p className="max-w-40 truncate text-sm font-semibold text-gray-900">
                      {review.reviewer.name}
                    </p>
                    <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
                      {review.reviewer.email ||
                        review.reviewer.phone ||
                        "No contact info"}
                    </p>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="min-w-0">
                    <p className="max-w-40 truncate text-sm font-medium text-gray-800">
                      {sellerName}
                    </p>
                    <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
                      {review.seller.email ||
                        review.seller.phone ||
                        review.seller.name ||
                        "No contact info"}
                    </p>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <ListingThumbnail review={review} />
                    <div className="min-w-0">
                      <p className="max-w-52 truncate text-sm font-semibold text-gray-900">
                        {review.listing?.title ?? "Listing unavailable"}
                      </p>
                      <p className="mt-0.5 max-w-52 truncate font-mono text-xs text-gray-500">
                        Order {getOrderLabel(review)}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <ReviewStars rating={review.rating} size={14} />
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-gray-700">
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      {review.rating}/5
                    </span>
                  </div>
                  <p className="mt-1 max-w-56 truncate text-xs text-gray-500">
                    {review.comment.trim() || "No comment provided."}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <StatusBadge review={review} />
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                  {formatReviewDate(review.createdAt)}
                </td>

                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => onView(review)}
                      disabled={disabled}
                      title="View review details"
                      aria-label={`View review from ${review.reviewer.name}`}
                      className="h-8 w-8 rounded-lg border-gray-200 text-gray-600 hover:border-leaf hover:text-leaf"
                    >
                      <Eye size={14} />
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => onRemove(review)}
                      disabled={disabled || review.removed}
                      title={removeTitle}
                      aria-label={`Remove review from ${review.reviewer.name}`}
                      className={cn(
                        "h-8 w-8 rounded-lg",
                        review.removed
                          ? "border-gray-200 text-gray-400"
                          : "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700",
                      )}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
