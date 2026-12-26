"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Loader2, ShieldCheck, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ReviewStars } from "@/components/dashboard/user/reviews/ReviewStars";
import type { AdminReview, AdminReviewDetail } from "./types";

interface ReviewDeleteDialogProps {
  review: AdminReview | AdminReviewDetail | null;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (input: { reason?: string }) => void | Promise<void>;
}

export function ReviewDeleteDialog({
  review,
  isSubmitting,
  onClose,
  onConfirm,
}: ReviewDeleteDialogProps) {
  const [reason, setReason] = useState("");

  useEffect(() => {
    setReason("");
  }, [review?._id]);

  const trimmedReason = reason.trim();
  const reasonValid =
    trimmedReason.length === 0 || trimmedReason.length >= 3;
  const canConfirm = Boolean(review) && reasonValid && !isSubmitting;

  const handleConfirm = () => {
    if (!review || !canConfirm) return;
    void onConfirm({ reason: trimmedReason });
  };

  return (
    <Dialog
      open={Boolean(review)}
      onOpenChange={(open) => {
        if (!open && !isSubmitting) onClose();
      }}
    >
      <DialogContent
        className="max-h-[92vh] max-w-lg overflow-y-auto"
        onEscapeKeyDown={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
        onPointerDownOutside={(event) => {
          if (isSubmitting) event.preventDefault();
        }}
      >
        {review ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Trash2 size={21} />
                </span>
                <div>
                  <DialogTitle>Remove this review?</DialogTitle>
                  <DialogDescription className="mt-1">
                    Confirm abusive or fraudulent review moderation.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {review.reviewer.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-gray-500">
                    {review.listing?.title ?? "Listing unavailable"}
                  </p>
                </div>
                <ReviewStars rating={review.rating} size={14} />
              </div>
              <p className="mt-2 line-clamp-3 break-words text-xs leading-relaxed text-gray-600">
                {review.comment.trim() || "No comment provided."}
              </p>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
              <AlertTriangle size={17} className="mt-0.5 shrink-0" />
              <p className="leading-relaxed">
                The review will be marked as removed and kept for moderation
                history. The related order and its order history are preserved.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label
                  htmlFor="admin-review-removal-reason"
                  className="text-sm font-semibold text-gray-800"
                >
                  Removal reason
                </Label>
                <span className="text-[11px] text-gray-400">
                  {reason.length}/500
                </span>
              </div>
              <Textarea
                id="admin-review-removal-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                maxLength={500}
                rows={4}
                disabled={isSubmitting}
                placeholder="Optional: explain why this review is being removed..."
                className="resize-none rounded-xl border-gray-200 text-sm focus-visible:ring-leaf"
              />
              <p className="text-xs text-gray-500">
                Optional. If provided, use at least 3 characters. Stored with
                the review for audit history.
              </p>
              {!reasonValid ? (
                <p className="text-xs font-medium text-red-600">
                  Removal reason must be at least 3 characters.
                </p>
              ) : null}
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-gray-100 bg-gray-50 p-3 text-xs text-gray-600">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-leaf" />
              <p className="leading-relaxed">
                Validation: removed reviews cannot be removed again, and their
                order record is never deleted by this action.
              </p>
            </div>

            <DialogFooter>
              <Button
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
                className="rounded-xl bg-red-600 text-white hover:bg-red-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Removing...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Remove Review
                  </>
                )}
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
