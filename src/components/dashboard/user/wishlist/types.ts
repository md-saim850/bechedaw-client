export type WishlistSort =
  | "newest"
  | "oldest"
  | "price-asc"
  | "price-desc";

export interface WishlistFilterValues {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  sort: WishlistSort;
}

export interface WishlistSeller {
  _id: string;
  name: string;
  image?: string;
  isVerified: boolean;
}

export interface WishlistListing {
  _id: string;
  title: string;
  description?: string;
  images: string[];
  price: number;
  originalPrice?: number;
  categoryId: string;
  condition: string;
  location: string;
  status: string;
  createdAt: string;
  seller: WishlistSeller | null;
}

export interface WishlistItem {
  id: string;
  listingId: string;
  addedAt: string;
  available: boolean;
  unavailableReason: string | null;
  listing: WishlistListing | null;
}

export interface WishlistRemoveResponse {
  removed: boolean;
  listingId: string;
}

export interface CheckoutSessionResponse {
  url?: string;
  orderId?: string;
}

export const DEFAULT_WISHLIST_FILTERS: WishlistFilterValues = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
  sort: "newest",
};
