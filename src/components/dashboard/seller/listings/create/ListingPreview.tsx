import { Image as ImageIcon, MapPin, Tag } from "lucide-react";

import { formatBDT, formatConditionLabel } from "../listing-utils";

interface ListingPreviewProps {
  title: string;
  description: string;
  price: string;
  condition: string;
  location: string;
  categoryLabel: string;
  imagePreviewUrl: string | null;
  statusLabel?: string;
  reviewNote?: string;
}

export function ListingPreview({
  title,
  description,
  price,
  condition,
  location,
  categoryLabel,
  imagePreviewUrl,
  statusLabel = "Pending Review",
  reviewNote = "New listings are saved with a Pending status and reviewed by an admin before they become visible in the marketplace.",
}: ListingPreviewProps) {
  const priceNumber = Number(price);
  const displayPrice =
    Number.isFinite(priceNumber) && priceNumber > 0
      ? formatBDT(priceNumber)
      : formatBDT(0);

  return (
    <aside
      aria-labelledby="listing-preview-heading"
      className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2
            id="listing-preview-heading"
            className="text-base font-bold text-gray-900"
          >
            Listing Preview
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            This is how your item will appear once approved.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
          {statusLabel}
        </span>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-100">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-mint text-leaf">
          {imagePreviewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imagePreviewUrl}
              alt="Selected product preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-leaf/60">
              <ImageIcon size={36} aria-hidden="true" />
              <span className="text-xs font-medium">Image preview</span>
            </div>
          )}
        </div>

        <div className="space-y-2.5 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-semibold text-leaf">
              {categoryLabel || "Category"}
            </span>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-600">
              {condition ? formatConditionLabel(condition) : "Condition"}
            </span>
          </div>

          <h3 className="line-clamp-2 break-words text-base font-bold text-gray-900">
            {title.trim() || "Your product title"}
          </h3>

          <p className="text-xl font-black text-leaf">{displayPrice}</p>

          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            <MapPin size={13} aria-hidden="true" />
            {location.trim() || "Your location"}
          </p>

          <p className="line-clamp-4 whitespace-pre-line text-xs leading-relaxed text-gray-500">
            {description.trim() ||
              "Your description will appear here so buyers can learn more about the item."}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
        <Tag size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p>{reviewNote}</p>
      </div>
    </aside>
  );
}
