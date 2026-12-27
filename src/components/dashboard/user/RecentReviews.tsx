import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

import type { BuyerDashboardRecentReview } from "./dashboard-types";
import { ReviewStars } from "./reviews/ReviewStars";

interface RecentReviewsProps {
  reviews: BuyerDashboardRecentReview[];
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime()) || date.getTime() === 0) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function RecentReviews({ reviews }: RecentReviewsProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-gray-900">Recent Reviews</h3>
          <p className="mt-0.5 text-xs text-gray-500">
            Feedback you&apos;ve shared on your purchases
          </p>
        </div>

        <Link
          href="/dashboard/user/reviews"
          className="flex items-center gap-1 text-sm font-medium text-leaf hover:underline"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      {reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 px-4 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-leaf">
            <Star size={22} />
          </div>
          <p className="mt-3 text-sm font-semibold text-gray-900">
            No reviews yet
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Reviews you submit for delivered orders will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="rounded-xl border border-gray-100 bg-gray-50/60 p-4 transition hover:border-green-200 hover:bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {review.listing.title}
                </p>
                <span className="text-xs text-gray-400">
                  {formatDate(review.createdAt)}
                </span>
              </div>

              <div className="mt-2">
                <ReviewStars rating={review.rating} size={15} showValue />
              </div>

              <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                {review.comment.trim() || "No written comment provided."}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
