"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, RotateCcw, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getMyReviews } from "@/lib/reviews";
import { ReviewEmptyState } from "./ReviewEmptyState";
import { ReviewList } from "./ReviewList";
import { ReviewStats } from "./ReviewStats";
import type { Review } from "./types";

function ReviewsSkeleton() {
  return (
    <div
      className="space-y-6 sm:space-y-8"
      aria-busy="true"
      aria-label="Loading your reviews"
    >
      <div className="grid gap-5 sm:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="h-[164px] animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm"
          />
        ))}
      </div>

      <div className="space-y-4">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row"
          >
            <div className="h-28 w-full shrink-0 animate-pulse rounded-xl bg-gray-100 sm:h-24 sm:w-24" />

            <div className="flex-1 space-y-3">
              <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
              <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
              <div className="h-3 w-1/4 animate-pulse rounded bg-gray-100" />
              <div className="h-12 w-full animate-pulse rounded bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ReviewsErrorProps {
  message: string;
  onRetry: () => void;
}

function ReviewsError({ message, onRetry }: ReviewsErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
        <AlertTriangle size={30} />
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900">
        Couldn&apos;t load your reviews
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">{message}</p>

      <Button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
      >
        <RotateCcw />
        Try again
      </Button>
    </div>
  );
}

export function MyReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getMyReviews();
      setReviews(Array.isArray(data) ? data : []);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your reviews",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const stats = useMemo(() => {
    const total = reviews.length;
    const ratingSum = reviews.reduce(
      (sum, review) =>
        sum + (Number.isFinite(review.rating) ? review.rating : 0),
      0,
    );
    const average = total > 0 ? ratingSum / total : 0;
    const fiveStar = reviews.filter((review) => review.rating === 5).length;

    return { total, average, fiveStar };
  }, [reviews]);

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-leaf">
            <Star size={22} />
          </span>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900">My Reviews</h1>

              {!loading && !error && (
                <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-leaf">
                  {reviews.length}{" "}
                  {reviews.length === 1 ? "review" : "reviews"}
                </span>
              )}
            </div>

            <p className="mt-1 text-sm text-gray-500">
              See and manage the feedback you&apos;ve shared on your delivered
              orders.
            </p>
          </div>
        </div>
      </section>

      {loading ? (
        <ReviewsSkeleton />
      ) : error ? (
        <ReviewsError message={error} onRetry={loadReviews} />
      ) : reviews.length === 0 ? (
        <ReviewEmptyState />
      ) : (
        <>
          <ReviewStats
            total={stats.total}
            average={stats.average}
            fiveStar={stats.fiveStar}
          />

          <ReviewList reviews={reviews} />
        </>
      )}
    </div>
  );
}
