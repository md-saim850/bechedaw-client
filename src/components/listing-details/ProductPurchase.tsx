"use client";

import { useState } from "react";
import { ShoppingCart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductPurchaseProps {
  listingId: string;
  disabled?: boolean;
  onCheckout: (listingId: string) => Promise<void>;
}

export default function ProductPurchase({
  listingId,
  disabled = false,
  onCheckout,
}: ProductPurchaseProps) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    try {
      setLoading(true);
      await onCheckout(listingId);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <Button
        className="w-full bg-leaf text-white hover:bg-leaf/90"
        size="lg"
        disabled={disabled || loading}
        onClick={handleCheckout}
      >
        <ShoppingCart className="mr-2 h-5 w-5" />
        {loading ? "Processing..." : "Buy Now"}
      </Button>

      <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={15} className="text-leaf" />
        Secure checkout powered by Stripe
      </div>
    </div>
  );
}
