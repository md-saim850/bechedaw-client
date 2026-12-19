
"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export default function ProductGallery({
  images,
  title,
}: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  if (!images.length) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-gray-100">
        No product image available
      </div>
    );
  }

  const changeImage = (direction: number) => {
    setActiveImage(
      (current) => (current + direction + images.length) % images.length
    );
  };

  return (
    <div className="space-y-4">
      <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
        <Image
          src={images[activeImage]}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-contain"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={() => changeImage(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 rounded-full bg-white p-2 shadow"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={() => changeImage(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 rounded-full bg-white p-2 shadow"
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>

      <div className="flex gap-3 overflow-x-auto">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            onClick={() => setActiveImage(index)}
            className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${
              activeImage === index
                ? "border-green-600"
                : "border-transparent"
            }`}
          >
            <Image
              src={image}
              alt={`${title} ${index + 1}`}
              fill
              sizes="96px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
