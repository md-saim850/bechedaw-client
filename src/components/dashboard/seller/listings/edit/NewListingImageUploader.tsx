"use client";

import { ListingImageUploader } from "../create/ListingImageUploader";
import type { CreateListingImage } from "../create/types";

interface NewListingImageUploaderProps {
  images: CreateListingImage[];
  existingCount: number;
  maxImages: number;
  disabled?: boolean;
  error?: string;
  onAddFiles: (files: File[]) => void;
  onRemove: (imageId: string) => void;
}

export function NewListingImageUploader({
  images,
  existingCount,
  maxImages,
  disabled = false,
  error,
  onAddFiles,
  onRemove,
}: NewListingImageUploaderProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800">Add New Images</h3>
      <p className="mb-3 mt-1 text-xs text-gray-500">
        New images are previewed locally and uploaded to ImgBB only when you
        save your changes.
      </p>
      <ListingImageUploader
        images={images}
        maxImages={maxImages}
        existingCount={existingCount}
        disabled={disabled}
        error={error}
        onAddFiles={onAddFiles}
        onRemove={onRemove}
      />
    </div>
  );
}
