export type AdminReviewRatingFilter = "all" | "1" | "2" | "3" | "4" | "5";

export interface AdminReviewUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  image: string | null;
}

export interface AdminReviewSeller extends AdminReviewUser {
  businessName: string;
}

export interface AdminReviewListing {
  _id: string;
  title: string;
  images: string[];
  image: string | null;
  price: number | null;
  condition: string | null;
  location: string | null;
  status: string | null;
}

export interface AdminReviewOrder {
  _id: string;
  orderNumber: string | null;
  status: string;
  paymentStatus: string;
  amount: number | null;
  createdAt: string | null;
}

export interface AdminReview {
  _id: string;
  rating: number;
  comment: string;
  status: "approved" | "removed";
  createdAt: string;
  updatedAt: string;
  userId: string;
  orderId: string;
  listingId: string | null;
  sellerId: string;
  reviewer: AdminReviewUser;
  seller: AdminReviewSeller;
  listing: AdminReviewListing | null;
  order: AdminReviewOrder | null;
  removed: boolean;
  removedAt: string | null;
  removedBy: string | null;
  removalReason: string | null;
  previousStatus: string | null;
}

export interface AdminReviewDetail extends AdminReview {}

export interface AdminReviewsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AdminReviewsQuery {
  q?: string;
  rating?: AdminReviewRatingFilter;
  page?: number;
  limit?: number;
}

export interface RemoveAdminReviewResult {
  _id: string;
  deleted: true;
  softDeleted: true;
  status: "removed";
  reviewPreserved: true;
  orderId: string;
  orderPreserved: true;
  removedAt: string;
  removedBy: string;
  removalReason: string | null;
  review: AdminReviewDetail;
}
