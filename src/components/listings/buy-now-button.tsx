"use client";
import { useState } from "react";
import { api } from "@/lib/api";
export function BuyNowButton({ listingId }: { listingId: string }) {
  const [busy, setBusy] = useState(false);
  async function buy() {
    const shippingAddress = window.prompt("Enter your full shipping address");
    if (!shippingAddress?.trim()) return;
    try {
      setBusy(true);
      const result = await api<{ url: string }>("/payments/checkout-session", {
        method: "POST",
        body: JSON.stringify({ listingId, shippingAddress }),
      });
      if (!result.url) throw new Error("Checkout URL was not returned");
      window.location.assign(result.url);
    } catch (e) {
      window.alert(e instanceof Error ? e.message : "Unable to start checkout");
    } finally {
      setBusy(false);
    }
  }
  return (
    <button
      onClick={buy}
      disabled={busy}
      className="rounded-full bg-leaf px-6 py-3 font-semibold text-white disabled:opacity-50"
    >
      {busy ? "Preparing checkout…" : "Buy now"}
    </button>
  );
}
