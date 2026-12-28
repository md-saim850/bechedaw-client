import { api } from "@/lib/api";
import type { SellerReview } from "@/components/dashboard/user/reviews/types";
import type { Listing } from "@/types/listing";

export interface PublicCategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string | null;
  icon?: string | null;
  isActive?: boolean;
  listingCount: number;
}

export function getFeaturedListings(limit = 4): Promise<Listing[]> {
  return api<Listing[]>(`/listings/featured?limit=${limit}`);
}

export function getPublicCategories(): Promise<PublicCategory[]> {
  return api<PublicCategory[]>("/categories");
}

export function getTestimonials(limit = 6): Promise<SellerReview[]> {
  return api<SellerReview[]>(`/reviews/testimonials?limit=${limit}`);
}
