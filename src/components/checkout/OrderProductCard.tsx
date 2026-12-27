"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImageOff, MapPin, Package } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPaymentAmount } from "@/lib/payments";
import type { CheckoutOrderProduct } from "@/types/checkout";

import { formatCategoryLabel, formatConditionLabel } from "./checkout-utils";

interface OrderProductCardProps {
  product: CheckoutOrderProduct;
  currency: string;
}

export function OrderProductCard({
  product,
  currency,
}: OrderProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [product.image]);

  const image = product.image && !imageFailed ? product.image : null;
  const priceLabel = formatPaymentAmount(product.price, currency);

  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-base font-bold text-ink">
          <Package className="h-5 w-5 text-leaf" aria-hidden="true" />
          Product information
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-2xl bg-mint sm:h-32 sm:w-32">
            {image ? (
              <Image
                src={image}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, 128px"
                className="object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-gray-400">
                <ImageOff className="h-7 w-7" aria-hidden="true" />
                <span className="text-[11px] font-medium">No image</span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {product.condition ? (
                <Badge
                  variant="outline"
                  className="rounded-full border-emerald-200 bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-leaf"
                >
                  {formatConditionLabel(product.condition)}
                </Badge>
              ) : null}
              {product.categoryId ? (
                <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                  {formatCategoryLabel(product.categoryId)}
                </span>
              ) : null}
            </div>

            <h2 className="text-lg font-bold leading-snug text-gray-900">
              {product.title}
            </h2>

            {product.location ? (
              <p className="flex items-center gap-1.5 text-xs text-gray-500">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Ships from {product.location}
              </p>
            ) : null}

            {product.description ? (
              <p className="line-clamp-3 text-sm leading-relaxed text-gray-600">
                {product.description}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-2xl bg-gray-50 px-4 py-3">
          <span className="text-sm text-gray-500">Product price</span>
          <span className="text-base font-black text-leaf">
            {priceLabel ?? "Unavailable"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
