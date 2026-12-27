"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AlertTriangle, MessageSquareQuote, RotateCcw } from "lucide-react";

import { ReviewStars } from "@/components/dashboard/user/reviews/ReviewStars";
import type { SellerReview } from "@/components/dashboard/user/reviews/types";
import { Button } from "@/components/ui/button";
import { getTestimonials } from "@/lib/home";
import { MotionReveal } from "./MotionReveal";

export function TestimonialsSection() {
  const [reviews, setReviews] = useState<SellerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getTestimonials(6);
      setReviews(Array.isArray(data) ? data : []);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load customer testimonials.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTestimonials();
  }, [loadTestimonials]);

  return (
    <section id="testimonials" className="container py-16">
      <MotionReveal>
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Verified buyer feedback
          </p>
          <h2 className="mt-2 text-3xl font-bold text-ink">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
            Genuine reviews submitted by buyers after receiving their orders.
          </p>
        </div>

        {loading ? (
          <div
            className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
            aria-label="Loading testimonials"
          >
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-black/5 bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 animate-pulse rounded-full bg-gray-100" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
                    <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
                  </div>
                </div>
                <div className="mt-4 h-3 w-full animate-pulse rounded bg-gray-100" />
                <div className="mt-2 h-3 w-4/5 animate-pulse rounded bg-gray-100" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white p-8 text-center"
          >
            <AlertTriangle size={26} className="text-red-500" />
            <p className="mt-3 text-sm font-semibold text-ink">
              Couldn&apos;t load customer reviews
            </p>
            <p className="mt-1 text-xs text-gray-500">{error}</p>
            <Button
              type="button"
              onClick={() => void loadTestimonials()}
              className="mt-4 rounded-xl bg-leaf text-white hover:bg-leaf/90"
            >
              <RotateCcw size={15} />
              Try again
            </Button>
          </div>
        ) : reviews.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-leaf">
              <MessageSquareQuote size={22} />
            </div>
            <p className="mt-3 text-base font-semibold text-ink">
              No customer testimonials yet
            </p>
            <p className="mt-1 max-w-md text-sm text-gray-500">
              Verified reviews from completed marketplace orders will appear
              here as buyers share their experience.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => {
              const reviewerName =
                review.reviewer?.name?.trim() || "Verified Buyer";
              const initial = reviewerName.charAt(0).toUpperCase();

              return (
                <article
                  key={review._id}
                  className="flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-mint text-sm font-bold text-leaf">
                      {review.reviewer?.image ? (
                        <Image
                          src={review.reviewer.image}
                          alt={reviewerName}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      ) : (
                        initial
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink">
                        {reviewerName}
                      </p>
                      <ReviewStars rating={review.rating} size={14} />
                    </div>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  {review.listing?.title && (
                    <p className="mt-4 border-t border-gray-100 pt-3 text-xs font-medium text-gray-500">
                      Purchased:{" "}
                      <span className="text-ink">{review.listing.title}</span>
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </MotionReveal>
    </section>
  );
}
