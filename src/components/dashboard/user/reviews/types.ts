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
