import { api } from "@/lib/api";
import type {
  CreateReviewInput,
  Review,
} from "@/components/dashboard/user/reviews/types";

export function getMyReviews(): Promise<Review[]> {
  return api<Review[]>("/reviews");
}

export function createReview(input: CreateReviewInput): Promise<Review> {
  return api<Review>("/reviews", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
