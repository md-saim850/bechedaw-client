"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AlertTriangle,
  CalendarDays,
  Eye,
  FileText,
  MapPin,
  Package,
  Receipt,
  RotateCcw,
  Store,
  Tag,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ListingStatusBadge } from "@/components/dashboard/seller/listings/ListingStatusBadge";
import {
  formatBDT,
  formatCategoryLabel,
  formatConditionLabel,
  formatDashboardDate,
} from "@/components/dashboard/seller/listings/listing-utils";
import { getAdminListing } from "@/lib/admin-listings";
import { cn } from "@/lib/utils";
import { FeaturedBadge, InactiveListingBadge } from "./ListingBadges";
import { ListingActions } from "./ListingActions";
import type {
  AdminListing,
  AdminListingAction,
  AdminListingDetail,
} from "./types";

interface ListingDetailsProps {
  listingId: string | null;
  refreshKey?: number;
  modalOpen?: boolean;
  disabled?: boolean;
  onClose: () => void;
  onAction: (listing: AdminListing, action: AdminListingAction) => void;
}

export function ListingDetails({
  listingId,
  refreshKey = 0,
  modalOpen = false,
  disabled = false,
  onClose,
  onAction,
}: ListingDetailsProps) {
  const [mounted, setMounted] = useState(false);
  const [detail, setDetail] = useState<AdminListingDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveImage(0);
    setImageFailed(false);
    if (!listingId) {
      setDetail(null);
      setError(null);
      setLoading(false);
    }
  }, [listingId]);

  useEffect(() => {
    if (!listingId) {
      setDetail(null);
      setError(null);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);

    getAdminListing(listingId)
      .then((result) => {
        if (!active) return;
        setDetail(result);
        setActiveImage(0);
        setImageFailed(false);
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
  }, [listingId, refreshKey, reloadKey]);

  useEffect(() => {
    setImageFailed(false);
  }, [activeImage]);

  const modalOpenRef = useRef(modalOpen);
  const onCloseRef = useRef(onClose);
  modalOpenRef.current = modalOpen;
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!listingId) return;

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
  }, [listingId]);

  if (!mounted || !listingId) return null;

  const images = detail?.images ?? [];
  const primaryImage = images[activeImage] || detail?.image || null;
  const showImage = Boolean(primaryImage) && !imageFailed;
  const seller = detail?.seller ?? null;
  const sellerMeta = seller
    ? [seller.name, seller.email, seller.phone].filter(Boolean).join(" · ")
    : "";

  const actionHint = !detail
    ? ""
    : detail.status === "pending"
      ? "Review this pending submission and approve or reject it."
      : detail.status === "rejected"
        ? "This listing was rejected. You can remove it from the platform."
        : detail.status === "approved" || detail.status === "active"
          ? "This listing is live. Feature, unfeature, or remove it."
          : "This listing has order activity. Removing it preserves order and sales history.";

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
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4 sm:px-6">
          <div>
            <h2 id={titleId} className="text-lg font-bold text-gray-900">
              Listing Details
            </h2>
            <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
              Full listing information, performance and moderation actions.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            disabled={disabled}
            aria-label="Close listing details"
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
              aria-label="Loading listing details"
            >
              <div className="h-56 w-full animate-pulse rounded-2xl bg-gray-100 sm:h-72" />
              <div className="h-6 w-2/3 animate-pulse rounded bg-gray-100" />
              <div className="h-5 w-1/3 animate-pulse rounded bg-gray-100" />
              <div className="h-24 w-full animate-pulse rounded-2xl bg-gray-100" />
              <div className="h-32 w-full animate-pulse rounded-2xl bg-gray-100" />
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
              <div>
                <div className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl bg-mint text-leaf sm:h-72">
                  {showImage ? (
                    <Image
                      src={primaryImage as string}
                      alt={detail.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className="object-cover"
                      onError={() => setImageFailed(true)}
                    />
                  ) : (
                    <Package size={42} aria-hidden="true" />
                  )}
                </div>

                {images.length > 1 ? (
                  <div
                    className="mt-2 flex gap-2 overflow-x-auto pb-1"
                    aria-label="Listing images"
                  >
                    {images.map((image, index) => (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        aria-label={`Show image ${index + 1}`}
                        aria-pressed={activeImage === index}
                        className={cn(
                          "relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 bg-mint transition",
                          activeImage === index
                            ? "border-leaf"
                            : "border-transparent opacity-75 hover:opacity-100",
                        )}
                      >
                        <Image
                          src={image}
                          alt={`${detail.title} image ${index + 1}`}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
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
                <div className="flex flex-wrap items-center gap-2">
                  <ListingStatusBadge status={detail.status} />
                  {detail.isFeatured ? <FeaturedBadge /> : null}
                  {!detail.isActive ? <InactiveListingBadge /> : null}
                </div>
              </div>

              <section
                aria-label="Listing moderation actions"
                className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">
                      Moderation
                    </h3>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {actionHint}
                    </p>
                  </div>
                  <ListingActions
                    listing={detail}
                    showLabels
                    disabled={disabled}
                    onAction={(action) => onAction(detail, action)}
                  />
                </div>
              </section>

              <section
                aria-label="Listing information"
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
              >
                <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <div className="sm:col-span-2 lg:col-span-3">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <Store size={13} />
                      Seller
                    </dt>
                    <dd className="mt-1 break-words font-semibold text-gray-800">
                      {seller?.businessName || "Unknown seller"}
                    </dd>
                    {sellerMeta ? (
                      <p className="mt-0.5 break-words text-xs text-gray-500">
                        {sellerMeta}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <Tag size={13} />
                      Category
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {formatCategoryLabel(detail.categoryId)}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-gray-500">
                      Condition
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {formatConditionLabel(detail.condition)}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <MapPin size={13} />
                      Location
                    </dt>
                    <dd className="mt-1 break-words font-semibold text-gray-800">
                      {detail.location || "Not specified"}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <Eye size={13} />
                      Views
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {detail.views.toLocaleString("en-BD")}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <Receipt size={13} />
                      Orders
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {detail.ordersCount.toLocaleString("en-BD")}
                    </dd>
                    {detail.hasOrders ? (
                      <p className="mt-0.5 text-xs text-gray-500">
                        Order history is preserved if removed.
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <CalendarDays size={13} />
                      Created
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {formatDashboardDate(detail.createdAt)}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <CalendarDays size={13} />
                      Last updated
                    </dt>
                    <dd className="mt-1 font-semibold text-gray-800">
                      {formatDashboardDate(detail.updatedAt)}
                    </dd>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <dt className="text-xs font-medium text-gray-500">
                      Listing ID
                    </dt>
                    <dd className="mt-1 break-all font-mono text-xs text-gray-600">
                      {detail._id}
                    </dd>
                  </div>
                </dl>
              </section>

              <section
                aria-label="Listing description"
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
              >
                <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <FileText size={16} className="text-leaf" />
                  Description
                </h3>
                <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-gray-700">
                  {detail.description || "No description provided."}
                </p>
              </section>

              {detail.rejectionReason ? (
                <section
                  aria-label="Rejection reason"
                  className="rounded-2xl border border-red-100 bg-red-50 p-4"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-red-700">
                    <AlertTriangle size={16} />
                    Rejection Reason
                  </h3>
                  <p className="mt-2 whitespace-pre-line break-words text-sm leading-relaxed text-red-700">
                    {detail.rejectionReason}
                  </p>
                </section>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
