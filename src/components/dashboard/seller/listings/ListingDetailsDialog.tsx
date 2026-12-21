"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CalendarDays,
  Eye,
  Loader2,
  MapPin,
  Package,
  Pencil,
  RefreshCw,
  RotateCcw,
  Tag,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getSellerListing } from "@/lib/seller-listings";
import { ListingStatusBadge } from "./ListingStatusBadge";
import {
  formatBDT,
  formatCategoryLabel,
  formatConditionLabel,
  formatDashboardDate,
} from "./listing-utils";
import type { SellerListingDetail } from "./types";

interface ListingDetailsDialogProps {
  listingId: string | null;
  onClose: () => void;
}

export function ListingDetailsDialog({
  listingId,
  onClose,
}: ListingDetailsDialogProps) {
  const [mounted, setMounted] = useState(false);
  const [detail, setDetail] = useState<SellerListingDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!listingId) {
      setDetail(null);
      setError(null);
      setImageFailed(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);
    setImageFailed(false);

    getSellerListing(listingId)
      .then((result) => {
        if (active) setDetail(result);
      })
      .catch((loadError) => {
        if (!active) return;
        setDetail(null);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load listing details",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [listingId, reloadKey]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!listingId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [listingId, handleKeyDown]);

  if (!mounted || !listingId) return null;

  const showImage = Boolean(detail?.image) && !imageFailed;
  const isPublic =
    detail?.status === "approved" || detail?.status === "active";

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h2 id={titleId} className="text-lg font-bold text-gray-900">
              Listing Details
            </h2>
            <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
              Product information and performance for this listing.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close listing details"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {loading ? (
            <div
              className="space-y-4"
              aria-busy="true"
              aria-label="Loading listing details"
            >
              <div className="h-48 w-full animate-pulse rounded-2xl bg-gray-100" />
              <div className="h-6 w-2/3 animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
              <div className="h-24 w-full animate-pulse rounded-2xl bg-gray-100" />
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
                Could not load listing details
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
              <div className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-2xl bg-mint text-leaf sm:h-64">
                {showImage ? (
                  <Image
                    src={detail.image as string}
                    alt={detail.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 672px"
                    className="object-cover"
                    onError={() => setImageFailed(true)}
                  />
                ) : (
                  <Package size={42} aria-hidden="true" />
                )}
              </div>

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="break-words text-xl font-bold text-gray-900">
                    {detail.title}
                  </h3>
                  <p className="mt-1.5 text-2xl font-black text-leaf">
                    {formatBDT(detail.price)}
                  </p>
                </div>
                <ListingStatusBadge status={detail.status} />
              </div>

              <dl className="grid gap-3 rounded-2xl border border-gray-100 bg-gray-50/60 p-4 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-2">
                  <Tag size={16} className="mt-0.5 text-gray-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-gray-500">Category</dt>
                    <dd className="font-semibold text-gray-800">
                      {formatCategoryLabel(detail.categoryId)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Package size={16} className="mt-0.5 text-gray-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-gray-500">Condition</dt>
                    <dd className="font-semibold text-gray-800">
                      {formatConditionLabel(detail.condition)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5 text-gray-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-gray-500">Location</dt>
                    <dd className="font-semibold text-gray-800">
                      {detail.location || "Not specified"}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Eye size={16} className="mt-0.5 text-gray-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-gray-500">Views</dt>
                    <dd className="font-semibold text-gray-800">
                      {detail.views.toLocaleString("en-BD")}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <CalendarDays
                    size={16}
                    className="mt-0.5 text-gray-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-gray-500">Created</dt>
                    <dd className="font-semibold text-gray-800">
                      {formatDashboardDate(detail.createdAt)}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <RefreshCw
                    size={16}
                    className="mt-0.5 text-gray-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-gray-500">Orders</dt>
                    <dd className="font-semibold text-gray-800">
                      {detail.ordersCount}{" "}
                      {detail.ordersCount === 1 ? "order" : "orders"}
                    </dd>
                  </div>
                </div>
              </dl>

              {detail.description ? (
                <div>
                  <h4 className="text-sm font-bold text-gray-900">
                    Description
                  </h4>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-gray-600">
                    {detail.description}
                  </p>
                </div>
              ) : null}

              {detail.status === "rejected" && detail.rejectionReason ? (
                <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                  <AlertTriangle
                    size={16}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Rejection reason</p>
                    <p className="mt-1 text-xs leading-relaxed">
                      {detail.rejectionReason}
                    </p>
                  </div>
                </div>
              ) : null}

              {!isPublic ? (
                <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-700">
                  This listing is not currently visible on the public
                  marketplace.
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-col-reverse gap-2 sm:flex-row">
            {detail && isPublic ? (
              <Button
                asChild
                variant="outline"
                className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
              >
                <Link href={`/listing/${detail._id}`}>
                  <Eye size={15} />
                  View Public Page
                </Link>
              </Button>
            ) : null}

            <Button
              asChild
              variant="outline"
              className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
            >
              <Link href={`/dashboard/seller/listings/${listingId}/edit`}>
                <Pencil size={15} />
                Edit Listing
              </Link>
            </Button>
          </div>

          <Button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            Close
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
