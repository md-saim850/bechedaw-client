"use client";

import { toast } from "sonner";

import ProductDetailsPage from "./ProductDetailsPage";
import { api } from "@/lib/api";
import type { Listing } from "@/types/listing";

interface ProductDetailsClientProps {
  listing: Listing;
}

export default function ProductDetailsClient({
  listing,
}: ProductDetailsClientProps) {
  const handleCheckout = async (listingId: string) => {
    const shippingAddress = window.prompt("Enter your full shipping address");
    if (!shippingAddress?.trim()) return;

    try {
      const result = await api<{ url: string; orderId?: string }>(
        "/payments/checkout-session",
        {
          method: "POST",
          body: JSON.stringify({
            listingId,
            shippingAddress: shippingAddress.trim(),
          }),
        },
      );

      if (!result.url) {
        throw new Error("Checkout URL not found");
      }

      window.location.assign(result.url);
    } catch (error) {
      console.error("Checkout error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong",
      );
    }
  };

  return (
    <ProductDetailsPage
      listing={listing}
      onCheckout={handleCheckout}
    />
  );
}
