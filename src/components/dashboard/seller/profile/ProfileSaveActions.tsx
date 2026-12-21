import { AlertCircle, Check, Loader2, Save, X } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ProfileSaveActionsProps {
  isBusy: boolean;
  uploadingImage: boolean;
  uploadProgress: number;
  hasUnsavedChanges: boolean;
  onCancel: () => void;
}

export function ProfileSaveActions({
  isBusy,
  uploadingImage,
  uploadProgress,
  hasUnsavedChanges,
  onCancel,
}: ProfileSaveActionsProps) {
  return (
    <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-center gap-1.5 text-xs text-gray-400">
        {hasUnsavedChanges ? (
          <>
            <AlertCircle size={14} className="text-amber-500" />
            You have unsaved changes.
          </>
        ) : (
          <>
            <Check size={14} className="text-leaf" />
            All changes are saved.
          </>
        )}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isBusy}
          className="w-full rounded-xl border-gray-200 font-semibold sm:w-auto"
        >
          <X />
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isBusy}
          className="w-full rounded-xl bg-leaf font-semibold text-white hover:bg-leaf/90 sm:w-auto"
        >
          {isBusy ? (
            <>
              <Loader2 className="animate-spin" />
              {uploadingImage
                ? `Uploading image... ${uploadProgress}%`
                : "Saving Changes..."}
            </>
          ) : (
            <>
              <Save />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
