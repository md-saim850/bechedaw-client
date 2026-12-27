"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  BadgeCheck,
  CalendarDays,
  Loader2,
  MessageSquareText,
  RotateCcw,
  Send,
  Star,
} from "lucide-react";
import { toast } from "sonner";

import { ReviewsPagination } from "@/components/dashboard/admin/reviews/ReviewsPagination";
import { getInitials } from "@/components/checkout/checkout-utils";
import { ReviewStars } from "@/components/dashboard/user/reviews/ReviewStars";
import type {
  EligibleReviewOrder,
  SellerReview,
  SellerReviewsMeta,
} from "@/components/dashboard/user/reviews/types";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import {
  createReview,
  getEligibleReviewOrders,
  getSellerReviews,
} from "@/lib/reviews";
import { cn } from "@/lib/utils";

interface ListingReviewsProps {
  sellerId?: string | null;
  sellerName?: string | null;
  pageSize?: number;
}

const DEFAULT_PAGE_SIZE = 5;

const EMPTY_META: SellerReviewsMeta = {
  page: 1,
  limit: DEFAULT_PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
  averageRating: 0,
};

function formatReviewDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";

  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getReviewerImage(review: SellerReview): string | null {
  const image = review.reviewer?.image;
  return typeof image === "string" && image.trim() ? image.trim() : null;
}

function ReviewerAvatar({ review }: { review: SellerReview }) {
  const image = getReviewerImage(review);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [image]);

  const name = review.reviewer?.name?.trim() || "Bechedaw buyer";
  const showImage = Boolean(image) && !imageFailed;

  return (
    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-mint">
      {showImage && image ? (
        <Image
          src={image}
          alt={name}
          fill
          sizes="44px"
          className="object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-xs font-bold text-leaf">
          {getInitials(name)}
        </span>
      )}
    </div>
  );
}

function SellerReviewCard({ review }: { review: SellerReview }) {
  const reviewerName =
    review.reviewer?.name?.trim() || "Bechedaw buyer";
  const comment = review.comment?.trim();
  const listing = review.listing;

  return (
    <article className="rounded-2xl border border-black/5 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex items-start gap-3">
        <ReviewerAvatar review={review} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="break-words text-sm font-bold text-ink">
                  {reviewerName}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-[10px] font-semibold text-leaf">
                  <BadgeCheck size={11} aria-hidden="true" />
                  Verified buyer
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                <ReviewStars rating={review.rating} size={14} showValue />
                <span
                  className="inline-flex items-center gap-1 text-xs text-gray-400"
                  title={review.createdAt}
                >
                  <CalendarDays size={12} aria-hidden="true" />
                  <time dateTime={review.createdAt}>
                    {formatReviewDate(review.createdAt)}
                  </time>
                </span>
              </div>
            </div>
          </div>

          {comment ? (
            <p className="mt-3 whitespace-pre-line break-words text-sm leading-6 text-gray-600">
              {comment}
            </p>
          ) : (
            <p className="mt-3 text-sm italic text-gray-400">
              No written comments were provided for this review.
            </p>
          )}

          {listing?._id && (
            <Link
              href={`/listing/${listing._id}`}
              className="mt-3 inline-flex max-w-full items-center gap-1.5 truncate text-xs font-medium text-gray-500 transition hover:text-leaf"
            >
              Purchased:{" "}
              <span className="truncate underline decoration-gray-300 underline-offset-2">
                {listing.title}
              </span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function ReviewsSkeleton() {
  return (
    <div
      className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]"
      aria-busy="true"
      aria-label="Loading seller reviews"
    >
      <div className="h-44 animate-pulse rounded-2xl border border-black/5 bg-white shadow-soft" />
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft"
          >
            <div className="flex gap-3">
              <div className="h-11 w-11 shrink-0 animate-pulse rounded-full bg-mint" />
              <div className="flex-1 space-y-2.5">
                <div className="h-4 w-36 animate-pulse rounded bg-gray-200" />
                <div className="h-3 w-28 animate-pulse rounded bg-gray-100" />
                <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyReviews() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-black/10 bg-white px-6 py-10 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-mint text-leaf">
        <MessageSquareText size={22} aria-hidden="true" />
      </span>
      <div>
        <p className="font-semibold text-ink">No reviews yet</p>
        <p className="mt-1 text-sm text-gray-500">
          Reviews from buyers with delivered orders will appear here.
        </p>
      </div>
    </div>
  );
}

export default function ListingReviews({
  sellerId,
  sellerName,
  pageSize = DEFAULT_PAGE_SIZE,
}: ListingReviewsProps) {
  const { data: session } = authClient.useSession();
  const currentUserId = session?.user?.id;

  const [reviews, setReviews] = useState<SellerReview[]>([]);
  const [meta, setMeta] = useState<SellerReviewsMeta>({
    ...EMPTY_META,
    limit: pageSize,
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [eligibleOrders, setEligibleOrders] = useState<EligibleReviewOrder[]>(
    [],
  );
  const [eligibleLoading, setEligibleLoading] = useState(false);
  const [eligibilityReloadKey, setEligibilityReloadKey] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setPage(1);
  }, [sellerId]);

  useEffect(() => {
    if (!sellerId) {
      setReviews([]);
      setMeta({ ...EMPTY_META, limit: pageSize });
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    getSellerReviews(sellerId, { page, limit: pageSize })
      .then((result) => {
        if (cancelled) return;
        setReviews(result.items);
        setMeta(result.meta);
        if (result.meta.totalPages > 0 && page > result.meta.totalPages) {
          setPage(result.meta.totalPages);
        }
      })
      .catch((loadError) => {
        if (cancelled) return;
        setReviews([]);
        setMeta({ ...EMPTY_META, limit: pageSize });
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load seller reviews",
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sellerId, page, pageSize, reloadKey]);

  useEffect(() => {
    if (!sellerId || !currentUserId) {
      setEligibleOrders([]);
      setEligibleLoading(false);
      setFormOpen(false);
      return;
    }

    let cancelled = false;
    setEligibleLoading(true);

    getEligibleReviewOrders(sellerId)
      .then((orders) => {
        if (cancelled) return;
        const list = Array.isArray(orders) ? orders : [];
        setEligibleOrders(list);
        setSelectedOrderId((current) =>
          list.some((order) => order.orderId === current)
            ? current
            : (list[0]?.orderId ?? ""),
        );
        if (list.length === 0) setFormOpen(false);
      })
      .catch(() => {
        if (!cancelled) setEligibleOrders([]);
      })
      .finally(() => {
        if (!cancelled) setEligibleLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sellerId, currentUserId, eligibilityReloadKey]);

  const handleRetry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const closeForm = () => {
    if (submitting) return;
    setFormOpen(false);
    setFormError(null);
  };

  const handleSubmitReview = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (submitting) return;

    if (!selectedOrderId) {
      setFormError("Select a delivered order to review.");
      return;
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      setFormError("Please choose a rating between 1 and 5 stars.");
      return;
    }

    setSubmitting(true);
    setFormError(null);

    try {
      await createReview({
        orderId: selectedOrderId,
        rating,
        comment: comment.trim() || undefined,
      });

      toast.success("Review submitted.");
      setFormOpen(false);
      setRating(0);
      setHoverRating(0);
      setComment("");
      setPage(1);
      setReloadKey((key) => key + 1);
      setEligibilityReloadKey((key) => key + 1);
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to submit your review. Please try again.";
      setFormError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const averageRating =
    meta.total > 0 && Number.isFinite(meta.averageRating)
      ? meta.averageRating
      : 0;
  const averageLabel = meta.total > 0 ? averageRating.toFixed(1) : "0.0";
  const heading = sellerName
    ? `Reviews for ${sellerName}`
    : "Seller reviews";
  const canWriteReview = Boolean(currentUserId) && eligibleOrders.length > 0;

  return (
    <section
      aria-labelledby="listing-reviews-heading"
      className="space-y-5"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
            Trusted feedback
          </p>
          <h2
            id="listing-reviews-heading"
            className="mt-1 break-words text-2xl font-bold tracking-tight text-ink"
          >
            {heading}
          </h2>
        </div>

        {canWriteReview && (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (formOpen) {
                closeForm();
              } else {
                setFormError(null);
                setFormOpen(true);
              }
            }}
            disabled={submitting || eligibleLoading}
            className="border-leaf/30 bg-white text-leaf hover:bg-mint hover:text-leaf"
          >
            <Star aria-hidden="true" />
            {formOpen ? "Close review form" : "Write a review"}
          </Button>
        )}
      </div>

      {formOpen && canWriteReview && (
        <form
          onSubmit={(event) => void handleSubmitReview(event)}
          className="space-y-4 rounded-2xl border border-black/5 bg-white p-5 shadow-soft"
        >
          <div>
            <h3 className="font-semibold text-ink">Share your experience</h3>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              You can submit one review for each delivered order. Reviews help
              other buyers shop with confidence.
            </p>
          </div>

          <div>
            <label
              htmlFor="listing-review-order"
              className="text-xs font-semibold uppercase tracking-wide text-gray-500"
            >
              Delivered order
            </label>
            <select
              id="listing-review-order"
              value={selectedOrderId}
              onChange={(event) => setSelectedOrderId(event.target.value)}
              disabled={submitting}
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-leaf disabled:bg-gray-50"
            >
              {eligibleOrders.map((order) => (
                <option key={order.orderId} value={order.orderId}>
                  {order.orderNumber
                    ? `Order #${order.orderNumber}`
                    : `Order ${order.orderId.slice(-8).toUpperCase()}`}{" "}
                  — {order.listing.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Your rating
            </p>
            <div className="mt-1.5 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((value) => {
                const activeValue = hoverRating || rating;
                const active = value <= activeValue;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    onMouseEnter={() => setHoverRating(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    onFocus={() => setHoverRating(value)}
                    onBlur={() => setHoverRating(0)}
                    disabled={submitting}
                    aria-label={`${value} star${value === 1 ? "" : "s"}`}
                    aria-pressed={rating === value}
                    className="rounded-md p-0.5 transition hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf disabled:opacity-60"
                  >
                    <Star
                      size={24}
                      className={cn(
                        "transition",
                        active
                          ? "fill-amber-400 text-amber-400"
                          : "fill-gray-100 text-gray-300",
                      )}
                    />
                  </button>
                );
              })}
              {rating > 0 && (
                <span className="ml-2 text-xs font-semibold text-gray-500">
                  {rating}/5
                </span>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="listing-review-comment"
              className="text-xs font-semibold uppercase tracking-wide text-gray-500"
            >
              Review description (optional)
            </label>
            <textarea
              id="listing-review-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={2000}
              rows={4}
              disabled={submitting}
              placeholder="Tell others about the product and your experience with the seller..."
              className="mt-1.5 w-full resize-y rounded-xl border border-gray-200 bg-white p-3 text-sm text-ink outline-none transition focus:border-leaf disabled:bg-gray-50"
            />
          </div>

          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-700"
            >
              <AlertTriangle size={15} className="mt-0.5 shrink-0" />
              <p>{formError}</p>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={closeForm}
              disabled={submitting}
              className="border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting || rating < 1 || !selectedOrderId}
              className="bg-leaf text-white hover:bg-leaf/90"
            >
              {submitting ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <Send aria-hidden="true" />
              )}
              {submitting ? "Submitting..." : "Submit review"}
            </Button>
          </div>
        </form>
      )}

      {loading ? (
        <ReviewsSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 rounded-2xl border border-red-100 bg-white px-6 py-10 text-center shadow-soft"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full bg-red-50 text-red-500">
            <AlertTriangle size={22} aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-ink">
              Couldn&apos;t load seller reviews
            </p>
            <p className="mt-1 max-w-md text-sm text-gray-500">{error}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleRetry}
            className="border-red-200 bg-white text-red-700 hover:bg-red-50"
          >
            <RotateCcw aria-hidden="true" />
            Try again
          </Button>
        </div>
      ) : reviews.length === 0 ? (
        <EmptyReviews />
      ) : (
        <>
          <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
            <aside className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft lg:self-start">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Average rating
              </p>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-4xl font-black tracking-tight text-ink">
                  {averageLabel}
                </span>
                <span className="text-sm font-medium text-gray-400">/ 5</span>
              </div>
              <ReviewStars
                rating={averageRating}
                size={18}
                className="mt-2"
              />
              <p className="mt-3 text-sm text-gray-500">
                Based on{" "}
                <span className="font-semibold text-ink">
                  {meta.total.toLocaleString("en-BD")}
                </span>{" "}
                {meta.total === 1 ? "review" : "reviews"}
              </p>
            </aside>

            <div className="space-y-4">
              {reviews.map((review) => (
                <SellerReviewCard key={review._id} review={review} />
              ))}
            </div>
          </div>

          {meta.totalPages > 1 && (
            <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-soft">
              <ReviewsPagination
                page={meta.page}
                totalPages={meta.totalPages}
                total={meta.total}
                limit={meta.limit}
                disabled={loading}
                onPageChange={(nextPage) => {
                  const safePage = Math.min(
                    Math.max(1, nextPage),
                    meta.totalPages,
                  );
                  if (safePage !== page) setPage(safePage);
                }}
              />
            </div>
          )}
        </>
      )}
    </section>
  );
}
