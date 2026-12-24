"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Package,
  ShieldCheck,
  Star,
  StarOff,
  Trash2,
  X,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ListingStatusBadge } from "@/components/dashboard/seller/listings/ListingStatusBadge";
import { formatBDT } from "@/components/dashboard/seller/listings/listing-utils";
import { cn } from "@/lib/utils";
import { FeaturedBadge } from "./ListingBadges";
import type { AdminListing, AdminListingAction } from "./types";

interface ListingConfirmDialogProps {
  listing: AdminListing | null;
  action: AdminListingAction | null;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (payload?: { rejectionReason?: string }) => void;
}

type Tone = "danger" | "success" | "warning";

interface ActionCopy {
  title: string;
  confirmLabel: string;
  loadingLabel: string;
  description: (listing: AdminListing) => string;
  tone: Tone;
}

const ACTION_COPY: Record<AdminListingAction, ActionCopy> = {
  approve: {
    title: "Approve this listing?",
    confirmLabel: "Approve Listing",
    loadingLabel: "Approving...",
    description: (listing) =>
      `“${listing.title}” will be published to the marketplace and become visible to buyers.`,
    tone: "success",
  },
  reject: {
    title: "Reject this listing?",
    confirmLabel: "Reject Listing",
    loadingLabel: "Rejecting...",
    description: (listing) =>
      `“${listing.title}” will be rejected. The rejection reason is stored with the listing and shown to the seller, who can update and resubmit it.`,
    tone: "danger",
  },
  feature: {
    title: "Feature this listing?",
    confirmLabel: "Feature Listing",
    loadingLabel: "Featuring...",
    description: (listing) =>
      `“${listing.title}” will be marked as featured and highlighted in featured placements across the marketplace.`,
    tone: "success",
  },
  unfeature: {
    title: "Remove featured status?",
    confirmLabel: "Remove Featured",
    loadingLabel: "Updating...",
    description: (listing) =>
      `“${listing.title}” will no longer be highlighted in featured placements across the marketplace.`,
    tone: "warning",
  },
  remove: {
    title: "Remove this listing?",
    confirmLabel: "Remove Listing",
    loadingLabel: "Removing...",
    description: (listing) =>
      `“${listing.title}” will be removed from the marketplace. Existing orders and order history are preserved.`,
    tone: "danger",
  },
};

function ActionIcon({ action }: { action: AdminListingAction }) {
  switch (action) {
    case "approve":
      return <CheckCircle2 size={22} />;
    case "reject":
      return <XCircle size={22} />;
    case "feature":
      return <Star size={22} />;
    case "unfeature":
      return <StarOff size={22} />;
    case "remove":
      return <Trash2 size={22} />;
  }
}

export function ListingConfirmDialog({
  listing,
  action,
  isSubmitting,
  onClose,
  onConfirm,
}: ListingConfirmDialogProps) {
  const [mounted, setMounted] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const reasonId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setRejectionReason("");
    setImageFailed(false);
  }, [listing?._id, action]);

  useEffect(() => {
    if (!listing || !action) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    if (action === "reject") {
      reasonRef.current?.focus();
    } else {
      cancelButtonRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [listing, action, isSubmitting, onClose]);

  if (!mounted || !listing || !action) return null;

  const copy = ACTION_COPY[action];
  const tone = copy.tone;
  const isReject = action === "reject";
  const trimmedReason = rejectionReason.trim();
  const canConfirm = !isSubmitting && (!isReject || trimmedReason.length > 0);
  const sellerName = listing.seller?.businessName || "Unknown seller";

  const handleConfirm = () => {
    if (!canConfirm) return;
    onConfirm(isReject ? { rejectionReason: trimmedReason } : undefined);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gray-100 bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                tone === "danger"
                  ? "bg-red-50 text-red-600"
                  : tone === "warning"
                    ? "bg-amber-50 text-amber-600"
                    : "bg-mint text-leaf",
              )}
            >
              <ActionIcon action={action} />
            </span>
            <div>
              <h2 id={titleId} className="text-lg font-bold text-gray-900">
                {copy.title}
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">Admin moderation</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close confirmation dialog"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
            {listing.image && !imageFailed ? (
              <Image
                src={listing.image}
                alt={listing.title}
                fill
                sizes="48px"
                className="object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <Package size={20} />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-900">
              {listing.title}
            </p>
            <p className="truncate text-xs text-gray-500">
              {sellerName} · {formatBDT(listing.price)}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <ListingStatusBadge status={listing.status} />
              {listing.isFeatured ? <FeaturedBadge /> : null}
            </div>
          </div>
        </div>

        <div
          id={descriptionId}
          className={cn(
            "mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm",
            tone === "danger"
              ? "border-red-100 bg-red-50 text-red-700"
              : tone === "warning"
                ? "border-amber-100 bg-amber-50 text-amber-800"
                : "border-green-100 bg-green-50 text-leaf",
          )}
        >
          {tone === "danger" ? (
            <AlertTriangle size={17} className="mt-0.5 shrink-0" />
          ) : (
            <ShieldCheck size={17} className="mt-0.5 shrink-0" />
          )}
          <p className="leading-relaxed">{copy.description(listing)}</p>
        </div>

        {isReject ? (
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor={reasonId}
                className="text-sm font-semibold text-gray-800"
              >
                Rejection reason <span className="text-red-500">*</span>
              </Label>
              <span className="text-[11px] text-gray-400">
                {rejectionReason.length}/1000
              </span>
            </div>
            <Textarea
              ref={reasonRef}
              id={reasonId}
              value={rejectionReason}
              onChange={(event) => setRejectionReason(event.target.value)}
              maxLength={1000}
              rows={4}
              disabled={isSubmitting}
              placeholder="Explain why this listing is being rejected..."
              aria-required="true"
              className="resize-none rounded-xl border-gray-200 text-sm focus-visible:ring-leaf"
            />
            <p className="text-xs text-gray-500">
              This reason is stored with the listing and shown to the seller.
            </p>
          </div>
        ) : null}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            ref={cancelButtonRef}
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={handleConfirm}
            disabled={!canConfirm}
            className={cn(
              "rounded-xl text-white",
              tone === "danger"
                ? "bg-red-600 hover:bg-red-700"
                : tone === "warning"
                  ? "bg-amber-600 hover:bg-amber-700"
                  : "bg-leaf hover:bg-leaf/90",
            )}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                {copy.loadingLabel}
              </>
            ) : (
              copy.confirmLabel
            )}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
