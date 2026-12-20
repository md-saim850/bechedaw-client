"use client";

import { useRef, useState } from "react";
import { Camera, Loader2, Trash2, UploadCloud, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

interface ProfileImageUploadProps {
  previewUrl: string;
  fileName?: string | null;
  disabled?: boolean;
  uploading?: boolean;
  progress?: number;
  error?: string;
  hasPendingFile?: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
}

export function ProfileImageUpload({
  previewUrl,
  fileName,
  disabled = false,
  uploading = false,
  progress = 0,
  error,
  hasPendingFile = false,
  onSelect,
  onRemove,
}: ProfileImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [validationError, setValidationError] = useState("");

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setValidationError("Please select a JPG, PNG, WebP or GIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setValidationError("Profile image must be 2MB or smaller.");
      event.target.value = "";
      return;
    }

    setValidationError("");
    event.target.value = "";
    onSelect(file);
  };

  const handleRemove = () => {
    setValidationError("");
    if (inputRef.current) inputRef.current.value = "";
    onRemove();
  };

  const displayError = validationError || error;

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
      <div className="relative h-28 w-28 shrink-0">
        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-mint shadow-soft ring-1 ring-green-100">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Profile image preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound className="h-12 w-12 text-leaf/60" />
          )}

          {uploading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-3xl bg-ink/55 text-white backdrop-blur-[1px]">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-xs font-semibold">{progress}%</span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled || uploading}
          aria-label="Change profile image"
          className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-leaf text-white shadow-md transition hover:bg-leaf/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Camera size={16} />
        </button>
      </div>

      <div className="min-w-0 flex-1">
        <input
          ref={inputRef}
          id="profile-image"
          type="file"
          accept={ALLOWED_IMAGE_TYPES.join(",")}
          onChange={handleFileChange}
          disabled={disabled || uploading}
          className="hidden"
        />

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => inputRef.current?.click()}
            disabled={disabled || uploading}
            className="rounded-xl border-gray-200 text-sm font-semibold text-gray-700 hover:border-leaf hover:text-leaf"
          >
            {uploading ? (
              <>
                <Loader2 className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <UploadCloud />
                {previewUrl ? "Change Photo" : "Upload Photo"}
              </>
            )}
          </Button>

          {(previewUrl || hasPendingFile) && (
            <Button
              type="button"
              variant="ghost"
              onClick={handleRemove}
              disabled={disabled || uploading}
              className="rounded-xl text-sm font-semibold text-gray-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 />
              {hasPendingFile ? "Discard Selection" : "Remove Photo"}
            </Button>
          )}
        </div>

        <p className="mt-2 text-xs leading-relaxed text-gray-500">
          JPG, PNG, WebP or GIF. Maximum size 2MB. Uploaded securely via ImgBB.
        </p>

        {fileName && hasPendingFile && (
          <p className="mt-1 truncate text-xs font-medium text-leaf">
            Selected: {fileName}
          </p>
        )}

        {uploading && (
          <div className="mt-3 max-w-xs">
            <div
              role="progressbar"
              aria-label="Profile image upload progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="h-2 w-full overflow-hidden rounded-full bg-green-100"
            >
              <div
                className="h-full rounded-full bg-leaf transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-1 text-xs font-medium text-leaf">
              Uploading image... {progress}%
            </p>
          </div>
        )}

        {displayError && (
          <p role="alert" className="mt-2 text-xs font-medium text-red-500">
            {displayError}
          </p>
        )}
      </div>
    </div>
  );
}
