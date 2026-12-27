import { api } from "@/lib/api";
import { getMyProfile } from "@/lib/users";
import type { CheckoutOrderSummary } from "@/types/checkout";
import type { CheckoutSessionResult } from "@/types/payment";

export const CHECKOUT_ADDRESS_PLACEHOLDER =
  "Shipping address to be confirmed at checkout";

async function resolveFallbackShippingAddress(): Promise<string> {
  try {
    const profile = await getMyProfile();
    const fullAddress = profile.address?.fullAddress?.trim();
    if (fullAddress) return fullAddress;

    const joined = [
      profile.address?.area,
      profile.address?.district,
      profile.address?.division,
    ]
      .map((part) => part?.trim())
      .filter(Boolean)
      .join(", ");
    if (joined) return joined;
  } catch {
    // The checkout page will collect the address if the profile is unavailable.
  }

  return CHECKOUT_ADDRESS_PLACEHOLDER;
}

export async function createListingOrder(
  listingId: string,
): Promise<CheckoutOrderSummary> {
  const trimmed = listingId.trim();
  if (!trimmed) {
    throw new Error("Listing reference is missing.");
  }

  try {
    const result = await api<CheckoutOrderSummary>(
      "/payments/checkout/orders",
      {
        method: "POST",
        body: JSON.stringify({ listingId: trimmed }),
      },
    );

    if (!result.orderId?.trim()) {
      throw new Error("Order reference was not returned.");
    }

    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (!/route not found/i.test(message)) {
      throw error;
    }
  }

  // Compatibility with API deployments that only expose the legacy
  // listing checkout endpoint. The checkout page still initiates payment via
  // /payments/create-checkout-session using the returned order id.
  const shippingAddress = await resolveFallbackShippingAddress();
  const legacy = await api<CheckoutSessionResult>("/payments/checkout-session", {
    method: "POST",
    body: JSON.stringify({
      listingId: trimmed,
      shippingAddress,
    }),
  });

  if (!legacy.orderId?.trim()) {
    throw new Error("Order reference was not returned.");
  }

  return getCheckoutOrder(legacy.orderId);
}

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
