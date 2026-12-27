"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { createListingOrder } from "@/lib/checkout";

export function BuyNowButton({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function buy() {
    if (busy) return;

    try {
      setBusy(true);
      const order = await createListingOrder(listingId);
      router.push(`/checkout/${order.orderId}`);
    } catch (error) {
      window.alert(
        error instanceof Error ? error.message : "Unable to start checkout",
      );
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void buy()}
      disabled={busy}
      aria-busy={busy}
      className="rounded-full bg-leaf px-6 py-3 font-semibold text-white disabled:opacity-50"
    >
      {busy ? "Preparing checkout…" : "Buy now"}
    </button>
  );
}
