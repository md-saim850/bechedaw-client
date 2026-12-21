"use client";

import { ListingFormActions } from "../create/ListingFormActions";

interface ListingUpdateActionsProps {
  isSubmitting: boolean;
  isUploading: boolean;
  uploadProgress: number;
  onCancel: () => void;
}

export function ListingUpdateActions({
  isSubmitting,
  isUploading,
  uploadProgress,
  onCancel,
}: ListingUpdateActionsProps) {
  return (
    <ListingFormActions
      isSubmitting={isSubmitting}
      isUploading={isUploading}
      uploadProgress={uploadProgress}
      onCancel={onCancel}
      hint="Changes to approved listings are resubmitted for admin review."
      submitLabel="Save Changes"
      savingLabel="Saving changes..."
    />
  );
}
