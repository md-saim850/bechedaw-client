"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

interface PaymentProductThumbProps {
  image: string | null;
  title: string;
  className?: string;
}

export function PaymentProductThumb({
  image,
  title,
  className,
}: PaymentProductThumbProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image]);

  const showImage = Boolean(image) && !failed;

  return (
    <span
      className={cn(
        "relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf",
        className,
      )}
    >
      {showImage && image ? (
        <Image
          src={image}
          alt={title}
          fill
          sizes="48px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <ImageOff size={17} aria-hidden="true" />
      )}
    </span>
  );
}
