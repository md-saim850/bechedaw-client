"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BadgeCheck, MapPin, Phone, Store } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CheckoutOrderSeller } from "@/types/checkout";

import { getInitials } from "./checkout-utils";

interface CheckoutSellerCardProps {
  seller: CheckoutOrderSeller;
}

export function CheckoutSellerCard({ seller }: CheckoutSellerCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [seller.image]);

  const image = seller.image && !imageFailed ? seller.image : null;

  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-base font-bold text-ink">
          <Store className="h-5 w-5 text-leaf" aria-hidden="true" />
          Seller information
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex items-start gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-mint">
            {image ? (
              <Image
                src={image}
                alt={seller.name}
                fill
                sizes="48px"
                className="object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-sm font-bold text-leaf">
                {getInitials(seller.name)}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-semibold text-gray-900">{seller.name}</h2>
              {seller.isVerified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-leaf">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified seller
                </span>
              ) : null}
            </div>

            {seller.location ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {seller.location}
              </p>
            ) : null}

            {seller.phone ? (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {seller.phone}
              </p>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
