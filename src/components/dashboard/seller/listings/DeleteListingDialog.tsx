"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AlertTriangle, Loader2, Package, ShieldCheck, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ListingStatusBadge } from "./ListingStatusBadge";
import { formatBDT } from "./listing-utils";
import type { SellerListing } from "./types";

interface DeleteListingDialogProps {
  listing: SellerListing | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteListingDialog({
  listing,
  isDeleting,
  onClose,
  onConfirm,
}: DeleteListingDialogProps) {
  const [mounted, setMounted] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setImageFailed(false);
  }, [listing?._id]);

  useEffect(() => {
    if (!listing) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isDeleting) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    cancelButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [listing, isDeleting, onClose]);

  if (!mounted || !listing) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <AlertTriangle size={22} />
            </span>
            <div>
              <h2 id={titleId} className="text-lg font-bold text-gray-900">
                Delete listing?
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">
                This listing will be hidden from the marketplace.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            aria-label="Close delete dialog"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-mint text-leaf">
            {listing.image && !imageFailed ? (
              <Image
                src={listing.image}
                alt={listing.title}
                width={48}
                height={48}
                sizes="48px"
                className="h-12 w-12 object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <Package size={20} aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-900">
              {listing.title}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-leaf">
                {formatBDT(listing.price)}
              </span>
              <ListingStatusBadge status={listing.status} />
            </div>
          </div>
        </div>

        <div
          id={descriptionId}
          className={
            listing.hasOrders
              ? "mt-4 rounded-xl border border-amber-100 bg-amber-50 p-3 text-sm text-amber-800"
              : "mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700"
          }
        >
          {listing.hasOrders ? (
            <>
              <p className="font-semibold">
                This listing has {listing.ordersCount}{" "}
                {listing.ordersCount === 1 ? "existing order" : "existing orders"}.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-700">
                Deleting only hides the listing. Your historical order records
                and their original product details will not be deleted or
                modified.
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold">
                Are you sure you want to delete this listing?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-red-600">
                It will no longer appear in your listings or on the
                marketplace.
              </p>
            </>
          )}
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-green-50/70 p-3 text-xs text-leaf">
          <ShieldCheck size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">
            Deletions use a safe soft-delete, so order history stays intact.
          </p>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            ref={cancelButtonRef}
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isDeleting}
            className="rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="rounded-xl bg-red-600 text-white hover:bg-red-700"
          >
            {isDeleting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <AlertTriangle size={16} />
                Delete Listing
              </>
            )}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
