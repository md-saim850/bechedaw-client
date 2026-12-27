"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface ProductGalleryProps {
  /** Listing image URLs. Missing or empty values render a fallback. */
  images?: string[];
  /** Used for image alt text and viewer labelling. */
  title: string;
  className?: string;
}

function ImageUnavailable({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-2 bg-mint/60 text-center",
        compact ? "p-2" : "p-6",
      )}
    >
      <span
        className={cn(
          "grid place-items-center rounded-full bg-white text-leaf shadow-soft",
          compact ? "h-8 w-8" : "h-14 w-14",
        )}
      >
        <ImageOff size={compact ? 14 : 24} />
      </span>
      {!compact && (
        <div>
          <p className="font-semibold text-ink">Image unavailable</p>
          <p className="mt-1 text-sm text-gray-500">
            This photo could not be loaded. Try another image.
          </p>
        </div>
      )}
    </div>
  );
}

export default function ProductGallery({
  images = [],
  title,
  className,
}: ProductGalleryProps) {
  const safeImages = images.filter(
    (image): image is string =>
      typeof image === "string" && image.trim().length > 0,
  );

  const [activeImage, setActiveImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (safeImages.length === 0) {
    return (
      <div
        className={cn(
          "flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-black/10 bg-mint/60 text-center md:aspect-[16/11]",
          className,
        )}
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-leaf shadow-soft">
          <ImageOff size={24} />
        </span>
        <div>
          <p className="font-semibold text-ink">No images available</p>
          <p className="mt-1 text-sm text-gray-500">
            The seller has not uploaded photos for this listing yet.
          </p>
        </div>
      </div>
    );
  }

  const currentIndex = Math.min(activeImage, safeImages.length - 1);
  const currentImage = safeImages[currentIndex];
  const isCurrentFailed = Boolean(failedImages[currentImage]);
  const hasMultipleImages = safeImages.length > 1;

  const markImageFailed = (image: string) => {
    setFailedImages((current) =>
      current[image] ? current : { ...current, [image]: true },
    );
  };

  const selectImage = (index: number) => {
    setActiveImage(index);
    setIsZoomed(false);
  };

  const changeImage = (direction: number) => {
    setActiveImage((current) => {
      const base = Math.min(current, safeImages.length - 1);
      return (base + direction + safeImages.length) % safeImages.length;
    });
    setIsZoomed(false);
  };

  const openLightbox = () => {
    if (isCurrentFailed) return;
    setActiveImage(currentIndex);
    setIsZoomed(false);
    setIsLightboxOpen(true);
  };

  const handleLightboxKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeImage(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      changeImage(1);
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div
        role="region"
        aria-label={`${title} image gallery`}
        className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/5 bg-mint/50 shadow-soft md:aspect-[16/11]"
      >
        {isCurrentFailed ? (
          <ImageUnavailable />
        ) : (
          <button
            type="button"
            onClick={openLightbox}
            aria-label={`Open larger image: ${title}, image ${currentIndex + 1} of ${safeImages.length}`}
            className="absolute inset-0 block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-leaf/60"
          >
            <Image
              src={currentImage}
              alt={`${title} — image ${currentIndex + 1} of ${safeImages.length}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-contain"
              onError={() => markImageFailed(currentImage)}
            />

            <span className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink shadow-soft backdrop-blur">
              <Maximize2 size={13} />
              Click to enlarge
            </span>
          </button>
        )}

        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={() => changeImage(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition hover:bg-white hover:text-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf/40"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => changeImage(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition hover:bg-white hover:text-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf/40"
            >
              <ChevronRight size={20} />
            </button>

            <span className="absolute bottom-3 right-3 z-10 rounded-full bg-ink/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
              {currentIndex + 1} / {safeImages.length}
            </span>
          </>
        )}
      </div>

      {hasMultipleImages && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {safeImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => selectImage(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
              className={cn(
                "relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition",
                index === currentIndex
                  ? "border-leaf ring-2 ring-leaf/15"
                  : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              {failedImages[image] ? (
                <ImageUnavailable compact />
              ) : (
                <Image
                  src={image}
                  alt={`${title} thumbnail ${index + 1}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                  onError={() => markImageFailed(image)}
                />
              )}
            </button>
          ))}
        </div>
      )}

      <Dialog
        open={isLightboxOpen}
        onOpenChange={(open) => {
          setIsLightboxOpen(open);
          if (!open) setIsZoomed(false);
        }}
      >
        <DialogContent
          className="w-[calc(100%-1rem)] max-w-6xl overflow-hidden border-white/10 bg-ink p-0 text-white shadow-2xl sm:w-[calc(100%-2rem)] sm:p-0 [&>button]:text-white/80 [&>button:hover]:bg-white/10 [&>button:hover]:text-white"
          onKeyDown={handleLightboxKeyDown}
        >
          <DialogTitle className="sr-only">{title} image viewer</DialogTitle>
          <DialogDescription className="sr-only">
            Use the arrow keys to browse images, click the image to zoom, and
            press Escape to close.
          </DialogDescription>

          <div className="relative flex h-[65vh] max-h-[720px] min-h-[260px] items-center justify-center overflow-hidden bg-black/40">
            {isCurrentFailed ? (
              <ImageUnavailable />
            ) : (
              <button
                type="button"
                onClick={() => setIsZoomed((current) => !current)}
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                aria-pressed={isZoomed}
                className={cn(
                  "relative h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60",
                  isZoomed ? "cursor-zoom-out" : "cursor-zoom-in",
                )}
              >
                <Image
                  src={currentImage}
                  alt={`${title} — image ${currentIndex + 1} of ${safeImages.length}`}
                  fill
                  sizes="90vw"
                  className={cn(
                    "object-contain transition-transform duration-300 ease-out",
                    isZoomed ? "scale-150" : "scale-100",
                  )}
                  onError={() => markImageFailed(currentImage)}
                />
              </button>
            )}

            {hasMultipleImages && (
              <>
                <button
                  type="button"
                  onClick={() => changeImage(-1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <ChevronLeft size={22} />
                </button>

                <button
                  type="button"
                  onClick={() => changeImage(1)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur">
              {currentIndex + 1} / {safeImages.length}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-ink px-4 py-3">
            {hasMultipleImages ? (
              <div className="flex min-w-0 gap-2 overflow-x-auto">
                {safeImages.map((image, index) => (
                  <button
                    key={`lightbox-${image}-${index}`}
                    type="button"
                    onClick={() => selectImage(index)}
                    aria-label={`Show image ${index + 1}`}
                    aria-current={currentIndex === index ? "true" : undefined}
                    className={cn(
                      "relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition",
                      index === currentIndex
                        ? "border-white"
                        : "border-transparent opacity-60 hover:opacity-100",
                    )}
                  >
                    {failedImages[image] ? (
                      <ImageUnavailable compact />
                    ) : (
                      <Image
                        src={image}
                        alt={`${title} thumbnail ${index + 1}`}
                        fill
                        sizes="64px"
                        className="object-cover"
                        onError={() => markImageFailed(image)}
                      />
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <span className="text-xs text-white/60">Single image</span>
            )}

            <button
              type="button"
              onClick={() => setIsZoomed((current) => !current)}
              disabled={isCurrentFailed}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
              {isZoomed ? "Zoom out" : "Zoom in"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
