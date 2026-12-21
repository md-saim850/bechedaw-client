"use client";

import { useState } from "react";
import { AlertCircle, Image as ImageIcon, Star, X } from "lucide-react";

import type { ExistingListingImage } from "./types";

interface ExistingListingImagesProps {
  images: ExistingListingImage[];
  disabled?: boolean;
  onRemove: (imageId: string) => void;
}

interface ExistingImageCardProps {
  image: ExistingListingImage;
  index: number;
  disabled: boolean;
  onRemove: (imageId: string) => void;
}

function ExistingImageCard({
  image,
  index,
  disabled,
  onRemove,
}: ExistingImageCardProps) {
  const [failed, setFailed] = useState(false);

  return (
    <li className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
      <div className="relative aspect-square bg-mint">
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-3 text-center text-leaf/70">
            <AlertCircle size={20} aria-hidden="true" />
            <span className="text-[11px] font-medium">Image unavailable</span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.url}
            alt={`Existing product image ${index + 1}`}
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        )}

        {index === 0 ? (
          <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-leaf shadow-sm">
            <Star size={11} aria-hidden="true" />
            Cover
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => onRemove(image.id)}
          disabled={disabled}
          aria-label={`Remove existing image ${index + 1}`}
          className="absolute right-1.5 top-1.5 rounded-full bg-black/60 p-1.5 text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <X size={13} aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-2 p-2">
        <p className="flex items-center gap-1.5 truncate text-xs font-medium text-gray-700">
          <ImageIcon size={13} className="shrink-0 text-leaf" aria-hidden="true" />
          Existing image {index + 1}
        </p>
      </div>
    </li>
  );
}

export function ExistingListingImages({
  images,
  disabled = false,
  onRemove,
}: ExistingListingImagesProps) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-800">Current Images</h3>
        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-600">
          {images.length} kept
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-500">
        These images are already on your listing. Images you do not remove are
        preserved when you save.
      </p>

      {images.length > 0 ? (
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((image, index) => (
            <ExistingImageCard
              key={image.id}
              image={image}
              index={index}
              disabled={disabled}
              onRemove={onRemove}
            />
          ))}
        </ul>
      ) : (
        <p className="mt-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 px-4 py-3 text-xs text-gray-500">
          All existing images have been marked for removal. Add at least one new
          image to save the listing.
        </p>
      )}
    </div>
  );
}
