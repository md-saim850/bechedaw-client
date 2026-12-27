import { api } from "@/lib/api";
import type {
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


