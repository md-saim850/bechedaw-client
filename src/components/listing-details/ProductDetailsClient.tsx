
"use client";

import { useState } from "react";
import { toast } from "sonner";

import ProductDetailsPage from "./ProductDetailsPage";
import type { Listing } from "@/types/listing";

interface ProductDetailsClientProps {
  listing: Listing;
}

export default function ProductDetailsClient({
  listing,
}: ProductDetailsClientProps) {
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const handleCheckout = async (listingId: string) => {
    try {
      setCheckoutLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/payments/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ listingId }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to start checkout"
        );
      }

      if (!result.url) {
        throw new Error("Checkout URL not found");
      }

      window.location.href = result.url;
    } catch (error) {
      console.error("Checkout error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <ProductDetailsPage
      listing={listing}
      onCheckout={handleCheckout}
    />
  );
}
