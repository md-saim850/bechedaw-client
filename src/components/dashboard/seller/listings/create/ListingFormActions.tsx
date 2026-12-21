"use client";

import { Loader2, Save, X } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ListingFormActionsProps {
  isSubmitting: boolean;
  isUploading: boolean;
  uploadProgress: number;
  onCancel: () => void;
  hint?: string;
  submitLabel?: string;
  savingLabel?: string;
}

export function ListingFormActions({
  isSubmitting,
  isUploading,
  uploadProgress,
  onCancel,
  hint = "New listings are submitted as Pending for admin review.",
  submitLabel = "Save Listing",
  savingLabel = "Saving listing...",
}: ListingFormActionsProps) {
  const isBusy = isSubmitting || isUploading;

  return (
    <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-gray-500">{hint}</p>

      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isBusy}
          className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
        >
          <X size={15} aria-hidden="true" />
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isBusy}
          className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
        >
          {isBusy ? (
            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
          ) : (
            <Save size={15} aria-hidden="true" />
          )}
          {isUploading
            ? `Uploading images... ${uploadProgress}%`
            : isSubmitting
              ? savingLabel
              : submitLabel}
        </Button>
      </div>
    </div>
  );
}
