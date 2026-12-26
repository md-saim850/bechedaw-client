import { api } from "@/lib/api";
import type { CheckoutOrderSummary } from "@/types/checkout";
import type { CheckoutSessionResult } from "@/types/payment";

export function getCheckoutOrder(
  orderId: string,
  signal?: AbortSignal,
): Promise<CheckoutOrderSummary> {
  const trimmed = orderId.trim();
  if (!trimmed) {
    return Promise.reject(new Error("Order reference is missing."));
  }

  return api<CheckoutOrderSummary>(
    `/payments/checkout/${encodeURIComponent(trimmed)}`,
    { signal },
  );
}

export async function startOrderCheckout(
  orderId: string,
  shippingAddress: string,
): Promise<CheckoutSessionResult> {
  const result = await api<CheckoutSessionResult>(
    "/payments/create-checkout-session",
    {
      method: "POST",
      body: JSON.stringify({
        orderId: orderId.trim(),
        shippingAddress: shippingAddress.trim(),
      }),
    },
  );

  if (!result.url?.trim()) {
    throw new Error("Stripe Checkout URL was not returned.");
  }

  return result;
}
