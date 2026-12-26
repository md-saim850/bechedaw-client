"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  CalendarDays,
  ImageOff,
  Loader2,
  Mail,
  MessageSquare,
  Package,
  Phone,
  ReceiptText,
  RotateCcw,
  ShieldCheck,
  Star,
  Store,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ReviewStars } from "@/components/dashboard/user/reviews/ReviewStars";
import {
  formatBDT,
  formatConditionLabel,
} from "@/components/dashboard/seller/listings/listing-utils";
import { getAdminReview } from "@/lib/admin-reviews";
import { cn } from "@/lib/utils";
import type { AdminReviewDetail } from "./types";

interface ReviewDetailsProps {
  reviewId: string | null;
  refreshKey?: number;
  modalOpen?: boolean;
  disabled?: boolean;
  onClose: () => void;
  onRemove: (review: AdminReviewDetail) => void;
}

function formatReviewDateTime(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </dt>
      <dd className="break-words text-sm font-medium text-gray-800 sm:text-right">
        {children}
      </dd>
    </div>
  );
}

function PersonAvatar({
  name,
  image,
  fallback,
}: {
  name: string;
  image: string | null;
  fallback: string;
}) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  if (image && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={name}
        className="h-11 w-11 shrink-0 rounded-full object-cover"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-leaf">
      {initials || fallback}
    </span>
  );
}

function PersonContact({
  email,
  phone,
}: {
  email: string;
  phone: string;
}) {
  return (
    <div className="mt-4 space-y-2.5 text-sm text-gray-600">
      <div className="flex items-start gap-2.5">
        <Mail size={15} className="mt-0.5 shrink-0 text-gray-400" />
        {email ? (
          <a
            href={`mailto:${email}`}
            className="break-all transition hover:text-leaf hover:underline"
          >
            {email}
          </a>
        ) : (
          <span className="text-gray-400">Email not provided</span>
        )}
      </div>
      <div className="flex items-start gap-2.5">
        <Phone size={15} className="mt-0.5 shrink-0 text-gray-400" />
        {phone ? (
          <a
            href={`tel:${phone}`}
            className="transition hover:text-leaf hover:underline"
          >
            {phone}
          </a>
        ) : (
          <span className="text-gray-400">Phone not provided</span>
        )}
      </div>
    </div>
  );
}

export function ReviewDetails({
  reviewId,
  refreshKey = 0,
  modalOpen = false,
  disabled = false,
  onClose,
  onRemove,
}: ReviewDetailsProps) {
  const [mounted, setMounted] = useState(false);
  const [detail, setDetail] = useState<AdminReviewDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setImageFailed(false);
    if (!reviewId) {
      setDetail(null);
      setError(null);
      setLoading(false);
    }
  }, [reviewId]);

  useEffect(() => {
    if (!reviewId) {
      setDetail(null);
      setError(null);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    getAdminReview(reviewId)
      .then((result) => {
        if (!active) return;
        setDetail(result);
        setImageFailed(false);
      })
      .catch((loadError) => {
        if (!active) return;
        setDetail(null);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load review details",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reviewId, refreshKey, reloadKey]);

  const modalOpenRef = useRef(modalOpen);
  const onCloseRef = useRef(onClose);
  modalOpenRef.current = modalOpen;
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!reviewId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !modalOpenRef.current) {
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [reviewId]);

  if (!mounted || !reviewId) return null;

  const listing = detail?.listing ?? null;
  const order = detail?.order ?? null;
  const showImage = Boolean(listing?.image) && !imageFailed;
  const orderLabel = order?.orderNumber
    ? order.orderNumber
    : detail
      ? `#${detail.orderId.slice(-8).toUpperCase()}`
      : "—";

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !disabled) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h2 id={titleId} className="text-lg font-bold text-gray-900">
              Review Details
            </h2>
            <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
              Complete review, reviewer, seller, listing, order and moderation
              information.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            disabled={disabled}
            aria-label="Close review details"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {loading ? (
            <div
              className="space-y-4"
              aria-busy="true"
              aria-label="Loading review details"
            >
              <div className="h-36 w-full animate-pulse rounded-2xl bg-gray-100" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />
                <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />
              </div>
              <div className="h-28 w-full animate-pulse rounded-2xl bg-gray-100" />
              <div className="h-36 w-full animate-pulse rounded-2xl bg-gray-100" />
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-100 bg-red-50 p-5 text-center"
            >
              <AlertTriangle
                size={26}
                className="mx-auto text-red-500"
                aria-hidden="true"
              />
              <p className="mt-3 font-semibold text-red-700">
                Could not load review details
              </p>
              <p className="mt-1 text-sm text-red-600">{error}</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setReloadKey((value) => value + 1)}
                className="mt-4 rounded-xl border-red-200 bg-white text-red-700 hover:bg-red-100"
              >
                <RotateCcw size={15} />
                Try again
              </Button>
            </div>
          ) : detail ? (
            <div className="space-y-5">
              <section
                aria-label="Review summary"
                className="rounded-2xl border border-gray-100 bg-gradient-to-br from-mint/50 via-white to-white p-4 sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-mint text-leaf sm:h-28 sm:w-32">
                    {showImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={listing?.image as string}
                        alt={listing?.title ?? "Listing"}
                        className="h-full w-full object-cover"
                        onError={() => setImageFailed(true)}
                      />
                    ) : listing?.image ? (
                      <ImageOff size={30} aria-hidden="true" />
                    ) : (
                      <Package size={32} aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="break-words text-lg font-bold text-gray-900">
                          {listing?.title ?? "Listing unavailable"}
                        </h3>
                        <p className="mt-1 font-mono text-xs font-semibold text-gray-500">
                          Order {orderLabel}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                          detail.removed
                            ? "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200"
                            : "bg-green-50 text-leaf",
                        )}
                      >
                        {detail.removed ? "Removed" : "Active"}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <ReviewStars rating={detail.rating} showValue />
                      <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-gray-600">
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        {detail.rating}/5
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                        <CalendarDays size={14} aria-hidden="true" />
                        Submitted {formatReviewDateTime(detail.createdAt)}
                      </span>
                    </div>

                    {!detail.removed ? (
                      <div className="mt-4">
                        <Button
                          type="button"
                          onClick={() => onRemove(detail)}
                          disabled={disabled}
                          className="rounded-xl bg-red-600 text-white hover:bg-red-700"
                        >
                          <Trash2 size={15} />
                          Remove Review
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>

              <section
                aria-label="Moderation history"
                className={cn(
                  "rounded-2xl border p-4 sm:p-5",
                  detail.removed
                    ? "border-red-100 bg-red-50/60"
                    : "border-gray-100 bg-white shadow-sm",
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                      detail.removed
                        ? "bg-red-100 text-red-600"
                        : "bg-mint text-leaf",
                    )}
                  >
                    {detail.removed ? (
                      <AlertTriangle size={19} />
                    ) : (
                      <ShieldCheck size={19} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-gray-900">
                      {detail.removed
                        ? "Review Removed"
                        : "Review Moderation"}
                    </h3>
                    <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-gray-500">
                      {detail.removed
                        ? "This review was removed from active display. The review record and its order history are retained for audit purposes."
                        : "This review is active. Removing it preserves the review record, order and history instead of deleting them permanently."}
                    </p>
                  </div>
                </div>

                {detail.removed ? (
                  <dl className="mt-4 grid gap-3 border-t border-red-100 pt-4 text-sm sm:grid-cols-2">
                    <DetailRow label="Removed At">
                      {formatReviewDateTime(detail.removedAt)}
                    </DetailRow>
                    <DetailRow label="Previous Status">
                      <span className="capitalize">
                        {detail.previousStatus ?? "approved"}
                      </span>
                    </DetailRow>
                    <DetailRow label="Removed By">
                      <span className="break-all font-mono text-xs">
                        {detail.removedBy ?? "—"}
                      </span>
                    </DetailRow>
                    {detail.removalReason ? (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Removal Reason
                        </dt>
                        <dd className="mt-1 whitespace-pre-line break-words text-sm text-gray-700">
                          {detail.removalReason}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                ) : null}
              </section>

              <section
                aria-label="Review comment"
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
              >
                <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <MessageSquare size={16} className="text-leaf" />
                  Review Comment
                </h3>
                {detail.comment.trim() ? (
                  <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-gray-700">
                    {detail.comment.trim()}
                  </p>
                ) : (
                  <p className="mt-3 text-sm italic text-gray-400">
                    No comment provided.
                  </p>
                )}
              </section>

              <div className="grid gap-4 md:grid-cols-2">
                <section
                  aria-label="Reviewer information"
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <UserRound size={16} className="text-leaf" />
                    Reviewer Information
                  </h3>
                  <div className="mt-4 flex items-center gap-3">
                    <PersonAvatar
                      name={detail.reviewer.name}
                      image={detail.reviewer.image}
                      fallback="R"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900">
                        {detail.reviewer.name}
                      </p>
                      <p className="text-xs text-gray-500">Reviewer</p>
                    </div>
                  </div>
                  <PersonContact
                    email={detail.reviewer.email}
                    phone={detail.reviewer.phone}
                  />
                </section>

                <section
                  aria-label="Seller information"
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <Store size={16} className="text-leaf" />
                    Seller Information
                  </h3>
                  <div className="mt-4 flex items-center gap-3">
                    <PersonAvatar
                      name={
                        detail.seller.businessName || detail.seller.name
                      }
                      image={detail.seller.image}
                      fallback="S"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900">
                        {detail.seller.businessName || detail.seller.name}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        Seller{detail.seller.name ? ` · ${detail.seller.name}` : ""}
                      </p>
                    </div>
                  </div>
                  <PersonContact
                    email={detail.seller.email}
                    phone={detail.seller.phone}
                  />
                </section>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <section
                  aria-label="Listing information"
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <Package size={16} className="text-leaf" />
                    Listing Information
                  </h3>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    <DetailRow label="Title">
                      {listing?.title ?? "Listing unavailable"}
                    </DetailRow>
                    <DetailRow label="Price">
                      {listing?.price !== null && listing?.price !== undefined
                        ? formatBDT(listing.price)
                        : "Not available"}
                    </DetailRow>
                    <DetailRow label="Condition">
                      {listing?.condition
                        ? formatConditionLabel(listing.condition)
                        : "Not specified"}
                    </DetailRow>
                    <DetailRow label="Location">
                      {listing?.location || "Not specified"}
                    </DetailRow>
                    <DetailRow label="Listing Status">
                      {listing?.status || "Unavailable"}
                    </DetailRow>
                    <DetailRow label="Listing ID">
                      <span className="break-all font-mono text-xs text-gray-600">
                        {detail.listingId ?? "Unavailable"}
                      </span>
                    </DetailRow>
                  </dl>
                </section>

                <section
                  aria-label="Order information"
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <ReceiptText size={16} className="text-leaf" />
                    Order Information
                  </h3>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    <DetailRow label="Order Number">
                      {order?.orderNumber ?? "Not assigned"}
                    </DetailRow>
                    <DetailRow label="Order Status">
                      <span className="capitalize">{order?.status ?? "Unknown"}</span>
                    </DetailRow>
                    <DetailRow label="Payment Status">
                      <span className="capitalize">
                        {order?.paymentStatus ?? "Unknown"}
                      </span>
                    </DetailRow>
                    <DetailRow label="Order Amount">
                      {order?.amount !== null && order?.amount !== undefined
                        ? formatBDT(order.amount)
                        : "Not available"}
                    </DetailRow>
                    <DetailRow label="Order Date">
                      {formatReviewDateTime(order?.createdAt ?? null)}
                    </DetailRow>
                    <DetailRow label="Order ID">
                      <span className="break-all font-mono text-xs text-gray-600">
                        {detail.orderId}
                      </span>
                    </DetailRow>
                  </dl>
                </section>
              </div>

              <section
                aria-label="Review record"
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
              >
                <h3 className="text-sm font-bold text-gray-900">
                  Review Record
                </h3>
                <dl className="mt-4 grid gap-x-8 gap-y-3.5 text-sm sm:grid-cols-2">
                  <DetailRow label="Review ID">
                    <span className="break-all font-mono text-xs text-gray-600">
                      {detail._id}
                    </span>
                  </DetailRow>
                  <DetailRow label="Last Updated">
                    {formatReviewDateTime(detail.updatedAt)}
                  </DetailRow>
                  <DetailRow label="Reviewer ID">
                    <span className="break-all font-mono text-xs text-gray-600">
                      {detail.userId}
                    </span>
                  </DetailRow>
                  <DetailRow label="Seller ID">
                    <span className="break-all font-mono text-xs text-gray-600">
                      {detail.sellerId || "Unavailable"}
                    </span>
                  </DetailRow>
                </dl>
              </section>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Loader2 size={24} className="animate-spin text-leaf" />
              <p className="mt-3 text-sm text-gray-500">
                Preparing review details...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
