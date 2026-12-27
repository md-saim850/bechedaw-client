export interface ReviewOrder {
  _id: string;
  orderNumber: string | null;
  status: string;
  amount: number | null;
  createdAt: string | null;
}

export interface ReviewListing {
  _id: string;
  title: string;
  images: string[];
  price: number | null;
  condition: string | null;
  location: string | null;
  status: string | null;
}

export interface Review {
  _id: string;
  rating: number;
  comment: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  orderId: string;
  listingId: string | null;
  order: ReviewOrder | null;
  listing: ReviewListing | null;
}

export interface CreateReviewInput {
  orderId: string;
  rating: number;
  comment?: string;
}

export interface SellerReviewReviewer {
  id: string;
  name: string;
  image: string | null;
}

export interface SellerReviewListing {
  _id: string;
  title: string;
  images: string[];
}

export interface SellerReview {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
  listingId: string | null;
  listing: SellerReviewListing | null;
  reviewer: SellerReviewReviewer;
}

export interface SellerReviewsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  averageRating: number;
}

export interface EligibleReviewOrder {
  orderId: string;
  orderNumber: string | null;
  deliveredAt: string | null;
  listing: {
    _id: string | null;
    title: string;
    image: string | null;
  };
}
