import { api } from "@/lib/api";
import type {
  CheckoutSessionResponse,
  WishlistItem,
  WishlistRemoveResponse,
} from "@/components/dashboard/user/wishlist/types";

export function getWishlist(): Promise<WishlistItem[]> {
  return api<WishlistItem[]>("/wishlist");
}

export function addToWishlist(listingId: string): Promise<WishlistItem> {
  return api<WishlistItem>(`/wishlist/${listingId}`, { method: "POST" });
}

export function removeFromWishlist(
  listingId: string,
): Promise<WishlistRemoveResponse> {
  return api<WishlistRemoveResponse>(`/wishlist/${listingId}`, {
    method: "DELETE",
  });
}

export async function startListingCheckout(
  listingId: string,
  shippingAddress: string,
): Promise<{ url: string; orderId?: string }> {
  const result = await api<CheckoutSessionResponse>(
    "/payments/checkout-session",
    {
      method: "POST",
      body: JSON.stringify({ listingId, shippingAddress }),
    },
  );
  if (!result.url) throw new Error("Checkout URL was not returned");
  return {
    url: result.url,
    ...(result.orderId ? { orderId: result.orderId } : {}),
  };
}
