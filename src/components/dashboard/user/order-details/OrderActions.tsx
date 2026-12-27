"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle,
  Loader2,
  Send,
  Star,
} from "lucide-react";
import { toast } from "sonner";

import { confirmBuyerOrderDelivery } from "@/lib/buyer-orders";
import { createReview } from "@/lib/reviews";
import { OrderDetails } from "./types";

interface OrderActionsProps {
  order: OrderDetails;
  onUpdated: (order: OrderDetails) => void;
}

export function OrderActions({ order, onUpdated }: OrderActionsProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const canConfirmDelivery =
    order.paymentStatus === "paid" && order.orderStatus === "shipped";
  const isDelivered = order.orderStatus === "delivered";
  const isCancelled = order.orderStatus === "cancelled";

  const confirmDelivery = async () => {
    if (loading || !canConfirmDelivery) return;

    setLoading(true);
    setError("");

    try {
      const updated = await confirmBuyerOrderDelivery(order._id);
      toast.success("Delivery confirmed. You can now leave a review.");
      onUpdated(updated);
    } catch (updateError) {
      const message =
        updateError instanceof Error
          ? updateError.message
          : "Unable to confirm delivery. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const submitReview = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submittingReview || !isDelivered) return;
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      setError("Please choose a rating between 1 and 5 stars.");
      return;
    }

    setSubmittingReview(true);
    setError("");
    try {
      await createReview({
        orderId: order._id,
        rating,
        comment: comment.trim() || undefined,
      });
      setReviewSubmitted(true);
      setShowReviewForm(false);
      toast.success("Review submitted.");
    } catch (reviewError) {
      const message =
        reviewError instanceof Error
          ? reviewError.message
          : "Unable to submit your review. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-bold text-gray-900">Order Actions</h2>

      {canConfirmDelivery ? (
        <>
          <p className="text-sm leading-relaxed text-gray-500">
            Once you have received this order, confirm delivery to complete the
            order and unlock reviews.
          </p>

          {error ? (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-700"
            >
              <AlertTriangle size={15} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => void confirmDelivery()}
            disabled={loading}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-leaf py-3 text-sm font-semibold text-white transition hover:bg-leaf/90 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <CheckCircle size={17} />
            )}
            {loading ? "Confirming..." : "Confirm Delivery"}
          </button>
        </>
      ) : isDelivered ? (
        <>
          <div className="flex items-start gap-2 rounded-xl bg-green-50 p-3 text-xs leading-relaxed text-green-700">
            <CheckCircle size={16} className="mt-0.5 shrink-0" />
            <p>
              This order has been delivered and completed. Share your experience
              with the seller and product.
            </p>
          </div>

          {reviewSubmitted ? (
            <div className="mt-4 space-y-3">
              <p className="rounded-xl bg-mint p-3 text-xs font-medium text-leaf">
                Thanks! Your review has been submitted.
              </p>
              <Link
                href="/dashboard/user/reviews"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-leaf py-3 text-sm font-semibold text-leaf transition hover:bg-leaf hover:text-white"
              >
                <Star size={17} />
                View My Reviews
              </Link>
            </div>
          ) : showReviewForm ? (
            <form onSubmit={(event) => void submitReview(event)} className="mt-4 space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Your Rating
                </p>
                <div className="mt-1.5 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      disabled={submittingReview}
                      aria-label={`${value} star${value === 1 ? "" : "s"}`}
                      aria-pressed={rating === value}
                      className="rounded-md p-0.5 transition hover:bg-yellow-50 disabled:opacity-60"
                    >
                      <Star
                        size={22}
                        className={
                          value <= rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-review-comment"
                  className="text-xs font-semibold uppercase tracking-wide text-gray-500"
                >
                  Comment (optional)
                </label>
                <textarea
                  id="order-review-comment"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  maxLength={2000}
                  rows={3}
                  disabled={submittingReview}
                  placeholder="Tell others about the product and seller..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800 outline-none transition focus:border-leaf disabled:bg-gray-50"
                />
              </div>

              {error ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-700"
                >
                  <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              ) : null}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowReviewForm(false);
                    setError("");
                  }}
                  disabled={submittingReview}
                  className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview || rating < 1}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-leaf py-2.5 text-sm font-semibold text-white transition hover:bg-leaf/90 disabled:opacity-60"
                >
                  {submittingReview ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Send size={15} />
                  )}
                  Submit Review
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => {
                setShowReviewForm(true);
                setError("");
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-leaf py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
            >
              <Star size={17} />
              Leave a Review
            </button>
          )}
        </>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-gray-50 p-3 text-xs leading-relaxed text-gray-500">
            {isCancelled
              ? "This order was cancelled and needs no further action."
              : order.paymentStatus !== "paid"
                ? "Waiting for payment confirmation. Order actions will become available once payment is confirmed."
                : "The seller is preparing this order. Delivery confirmation will become available after the order is marked as shipped."}
          </div>

          {!isCancelled &&
          order.paymentStatus !== "paid" &&
          order.paymentStatus !== "refunded" ? (
            <Link
              href={`/checkout/${order._id}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-leaf py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
            >
              Complete payment
            </Link>
          ) : null}
        </div>
      )}
    </div>
  );
}
