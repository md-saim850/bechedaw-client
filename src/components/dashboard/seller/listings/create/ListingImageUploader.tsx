"use client";

import { useCallback, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
  Loader2,
  UploadCloud,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ALLOWED_LISTING_IMAGE_TYPES,
  MAX_LISTING_IMAGE_SIZE,
} from "@/schemas/create-listing.schema";
import type { CreateListingImage } from "./types";

interface ListingImageUploaderProps {
  images: CreateListingImage[];
  maxImages: number;
  existingCount?: number;
  disabled?: boolean;
  error?: string;
  onAddFiles: (files: File[]) => void;
  onRemove: (imageId: string) => void;
}

const MAX_SIZE_LABEL = `${Math.round(MAX_LISTING_IMAGE_SIZE / (1024 * 1024))}MB`;

export function ListingImageUploader({
  images,
  maxImages,
  existingCount = 0,
  disabled = false,
  error,
  onAddFiles,
  onRemove,
}: ListingImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectionError, setSelectionError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const totalCount = existingCount + images.length;
  const atLimit = totalCount >= maxImages;
  const isDisabled = disabled || atLimit;

  const processFiles = useCallback(
    (selected: File[]) => {
      if (disabled || selected.length === 0) return;

      if (atLimit) {
        setSelectionError(
          `You can upload up to ${maxImages} images. Remove an image to add another.`,
        );
        return;
      }

      const remaining = Math.max(0, maxImages - totalCount);
      const accepted: File[] = [];
      const nextErrors: string[] = [];

      for (const file of selected) {
        const isAllowedType = (
          ALLOWED_LISTING_IMAGE_TYPES as readonly string[]
        ).includes(file.type);

        if (!isAllowedType) {
          nextErrors.push(
            `${file.name} is not a supported image type (use JPG, PNG, WebP or GIF).`,
          );
          continue;
        }

        if (file.size > MAX_LISTING_IMAGE_SIZE) {
          nextErrors.push(
            `${file.name} is larger than ${MAX_SIZE_LABEL}.`,
          );
          continue;
        }

        if (file.size === 0) {
          nextErrors.push(`${file.name} is empty.`);
          continue;
        }

        if (accepted.length >= remaining) {
          nextErrors.push(
            `Only ${maxImages} images can be added to a listing.`,
          );
          break;
        }

        accepted.push(file);
      }

      setSelectionError(nextErrors.join(" "));
      if (accepted.length > 0) onAddFiles(accepted);
    },
    [atLimit, disabled, maxImages, onAddFiles, totalCount],
  );

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    processFiles(files);
    event.target.value = "";
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!isDisabled) setDragActive(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    if (disabled) return;
    processFiles(Array.from(event.dataTransfer.files ?? []));
  };

  const hasUploadError = images.some((image) => image.status === "error");

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "rounded-2xl border-2 border-dashed p-5 text-center transition sm:p-6",
          dragActive
            ? "border-leaf bg-green-50"
            : "border-green-200 bg-mint/40",
          isDisabled && "opacity-70",
        )}
      >
        <input
          ref={inputRef}
          id="listing-images"
          type="file"
          multiple
          accept={ALLOWED_LISTING_IMAGE_TYPES.join(",")}
          onChange={handleInputChange}
          disabled={disabled || atLimit}
          aria-label="Upload product images"
          className="sr-only"
        />

        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-leaf shadow-sm">
          <UploadCloud size={22} aria-hidden="true" />
        </div>

        <p className="mt-3 text-sm font-semibold text-gray-800">
          {atLimit
            ? `Maximum of ${maxImages} images reached`
            : "Drag and drop product images here"}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          JPG, PNG, WebP or GIF. Up to {MAX_SIZE_LABEL} each. Maximum{" "}
          {maxImages} images.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled || atLimit}
            onClick={() => inputRef.current?.click()}
            className="rounded-xl border-green-200 bg-white text-leaf hover:bg-green-50 hover:text-leaf"
          >
            <ImageIcon size={15} aria-hidden="true" />
            Choose Images
          </Button>
          <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-gray-600">
            {totalCount} / {maxImages} selected
          </span>
        </div>

        <p className="mt-3 text-[11px] text-gray-400">
          Images are uploaded to ImgBB only when you save the listing.
        </p>
      </div>

      {selectionError ? (
        <p
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-xs text-red-500"
        >
          <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          {selectionError}
        </p>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-xs text-red-500"
        >
          <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      {images.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((image) => {
            const isUploading = image.status === "uploading";
            const isUploaded = image.status === "uploaded";
            const isFailed = image.status === "error";

            return (
              <li
                key={image.id}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
              >
                <div className="relative aspect-square bg-mint">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.previewUrl}
                    alt={`Preview of ${image.file.name}`}
                    className="h-full w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => onRemove(image.id)}
                    disabled={disabled || isUploading}
                    aria-label={`Remove ${image.file.name}`}
                    className="absolute right-1.5 top-1.5 rounded-full bg-black/60 p-1.5 text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>

                  {isUploading ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/45 px-3 text-white">
                      <Loader2
                        size={20}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/30">
                        <div
                          className="h-full rounded-full bg-white transition-all"
                          style={{ width: `${image.progress}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-semibold">
                        {image.progress}%
                      </span>
                    </div>
                  ) : null}

                  {isUploaded ? (
                    <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-leaf shadow-sm">
                      <CheckCircle2 size={11} aria-hidden="true" />
                      Uploaded
                    </span>
                  ) : null}

                  {isFailed ? (
                    <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                      <AlertCircle size={11} aria-hidden="true" />
                      Failed
                    </span>
                  ) : null}
                </div>

                <div className="space-y-0.5 p-2">
                  <p className="truncate text-xs font-medium text-gray-700">
                    {image.file.name}
                  </p>
                  <p className="text-[11px] text-gray-400">
                    {(image.file.size / 1024).toFixed(0)} KB
                  </p>
                  {isFailed && image.error ? (
                    <p className="text-[11px] leading-snug text-red-500">
                      {image.error}
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}

      {hasUploadError ? (
        <p className="mt-2 text-xs text-red-500">
          Some images failed to upload. Save the listing again to retry failed
          images.
        </p>
      ) : null}
    </div>
  );
}
