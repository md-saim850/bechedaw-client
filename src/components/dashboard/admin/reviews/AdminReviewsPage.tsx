"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Loader2, RotateCcw, Star } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { getAdminReviews, removeAdminReview } from "@/lib/admin-reviews";
import { cn } from "@/lib/utils";
import { EmptyReviewsState } from "./EmptyReviewsState";
import { ReviewDeleteDialog } from "./ReviewDeleteDialog";
import { ReviewDetails } from "./ReviewDetails";
import { ReviewsFilters } from "./ReviewsFilters";
import { ReviewsPagination } from "./ReviewsPagination";
import { ReviewsSkeleton } from "./ReviewsSkeleton";
import { ReviewsTable } from "./ReviewsTable";
import type {
  AdminReview,
  AdminReviewDetail,
  AdminReviewRatingFilter,
  AdminReviewsMeta,
} from "./types";

const PAGE_SIZE = 10;

const EMPTY_META: AdminReviewsMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

export function AdminReviewsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [rating, setRating] = useState<AdminReviewRatingFilter>("all");
  const [page, setPage] = useState(1);

  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [meta, setMeta] = useState<AdminReviewsMeta>(EMPTY_META);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [detailRefreshKey, setDetailRefreshKey] = useState(0);

  const [removeTarget, setRemoveTarget] = useState<
    AdminReview | AdminReviewDetail | null
  >(null);
  const [removeSubmitting, setRemoveSubmitting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getAdminReviews({
      q: debouncedSearch,
      rating,
      page,
      limit: PAGE_SIZE,
    })
      .then((result) => {
        if (!active) return;
        setReviews(result.items);
        setMeta(result.meta);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load reviews",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedSearch, rating, page, reloadKey]);

  useEffect(() => {
    if (loading) return;
    const maxPage = Math.max(1, meta.totalPages);
    if (page > maxPage) setPage(maxPage);
  }, [loading, meta.totalPages, page]);

  const retry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const handleRatingChange = useCallback(
    (value: AdminReviewRatingFilter) => {
      setRating(value);
      setPage(1);
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setRating("all");
    setPage(1);
  }, []);

  const openDetails = useCallback((review: AdminReview) => {
    setDetailsId(review._id);
  }, []);

  const closeDetails = useCallback(() => {
    setDetailsId(null);
  }, []);

  const requestRemove = useCallback(
    (review: AdminReview | AdminReviewDetail) => {
      if (review.removed) {
        toast.error("This review has already been removed");
        return;
      }
      setRemoveTarget(review);
    },
    [],
  );

  const closeRemove = useCallback(() => {
    if (removeSubmitting) return;
    setRemoveTarget(null);
  }, [removeSubmitting]);

  const handleConfirmRemove = useCallback(
    async (input: { reason?: string }) => {
      if (!removeTarget || removeSubmitting) return;

      const target = removeTarget;
      setRemoveSubmitting(true);

      try {
        await removeAdminReview(target._id, { reason: input.reason });
        toast.success("Review removed and history preserved");
        setRemoveTarget(null);
        setReloadKey((key) => key + 1);
        setDetailRefreshKey((key) => key + 1);
      } catch (removeError) {
        toast.error(
          removeError instanceof Error
            ? removeError.message
            : "Unable to remove review",
        );
        setReloadKey((key) => key + 1);
        setDetailRefreshKey((key) => key + 1);
      } finally {
        setRemoveSubmitting(false);
      }
    },
    [removeTarget, removeSubmitting],
  );

  const hasFilters = Boolean(
    debouncedSearch || search.trim() || rating !== "all",
  );
  const isInitialLoading = loading && reviews.length === 0 && !error;
  const showListSection =
    !error && (meta.total > 0 || reviews.length > 0 || hasFilters);

  return (
    <div className="space-y-6 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-leaf">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
            Review Management
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-gray-500">
            Monitor all platform reviews, search by reviewer, seller, listing or
            comment, filter by rating, inspect review details, and remove
            abusive or fraudulent reviews while preserving history.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
          <Star size={17} className="text-leaf" />
          {meta.total.toLocaleString("en-BD")}{" "}
          {meta.total === 1 ? "review" : "reviews"}
        </div>
      </header>

      <ReviewsFilters
        search={search}
        rating={rating}
        hasActiveFilters={hasFilters}
        disabled={loading && isInitialLoading}
        onSearchChange={setSearch}
        onRatingChange={handleRatingChange}
        onClear={clearFilters}
      />

      {isInitialLoading ? (
        <ReviewsSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load reviews
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error}
          </p>

          <Button
            type="button"
            onClick={retry}
            className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw />
            Try again
          </Button>
        </div>
      ) : meta.total === 0 ? (
        <EmptyReviewsState
          variant={hasFilters ? "no-results" : "empty"}
          onClearFilters={hasFilters ? clearFilters : undefined}
        />
      ) : showListSection ? (
        <section
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
          aria-label="Platform reviews"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">All Reviews</h2>
              <p className="mt-1 text-xs text-gray-500">
                {meta.total.toLocaleString("en-BD")}{" "}
                {meta.total === 1 ? "review" : "reviews"} found
                {debouncedSearch ? ` for “${debouncedSearch}”` : ""}
                {rating !== "all"
                  ? ` · ${rating} star${rating === "1" ? "" : "s"}`
                  : ""}
              </p>
            </div>

            {loading ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-leaf">
                <Loader2 size={14} className="animate-spin" />
                Updating...
              </span>
            ) : null}
          </div>

          <div
            className={cn(
              "transition-opacity",
              loading && "pointer-events-none opacity-60",
            )}
          >
            <ReviewsTable
              reviews={reviews}
              disabled={removeSubmitting}
              onView={openDetails}
              onRemove={requestRemove}
            />
          </div>

          <ReviewsPagination
            page={page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            disabled={loading}
            onPageChange={setPage}
          />
        </section>
      ) : null}

      <ReviewDetails
        reviewId={detailsId}
        refreshKey={detailRefreshKey}
        modalOpen={Boolean(removeTarget)}
        disabled={removeSubmitting}
        onClose={closeDetails}
        onRemove={requestRemove}
      />

      <ReviewDeleteDialog
        review={removeTarget}
        isSubmitting={removeSubmitting}
        onClose={closeRemove}
        onConfirm={handleConfirmRemove}
      />
    </div>
  );
}
