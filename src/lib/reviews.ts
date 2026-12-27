import { api, apiWithMeta } from "@/lib/api";
import type {
  CreateReviewInput,
  EligibleReviewOrder,
  Review,
  SellerReview,
  SellerReviewsMeta,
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

export async function getSellerReviews(
  sellerId: string,
  options: { page?: number; limit?: number } = {},
): Promise<{ items: SellerReview[]; meta: SellerReviewsMeta }> {
  const page = Math.max(1, options.page ?? 1);
  const limit = Math.max(1, options.limit ?? 5);
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const { data, meta } = await apiWithMeta<
    SellerReview[],
    Partial<SellerReviewsMeta>
  >(`/reviews/seller/${encodeURIComponent(sellerId)}?${params.toString()}`);

  const items = Array.isArray(data) ? data : [];
  const total =
    typeof meta?.total === "number" && Number.isFinite(meta.total)
      ? meta.total
      : items.length;
  const totalPages =
    typeof meta?.totalPages === "number" && Number.isFinite(meta.totalPages)
      ? Math.max(0, meta.totalPages)
      : total > 0
        ? Math.ceil(total / limit)
        : 0;
  const averageRating =
    typeof meta?.averageRating === "number" &&
    Number.isFinite(meta.averageRating)
      ? meta.averageRating
      : items.length > 0
        ? items.reduce(
            (sum, review) =>
              sum + (Number.isFinite(review.rating) ? review.rating : 0),
            0,
          ) / items.length
        : 0;

  return {
    items,
    meta: {
      page: typeof meta?.page === "number" ? meta.page : page,
      limit: typeof meta?.limit === "number" ? meta.limit : limit,
      total,
      totalPages,
      hasNextPage:
        typeof meta?.hasNextPage === "boolean"
          ? meta.hasNextPage
          : totalPages > 0 && page < totalPages,
      hasPreviousPage:
        typeof meta?.hasPreviousPage === "boolean"
          ? meta.hasPreviousPage
          : page > 1 && total > 0,
      averageRating,
    },
  };
}

export function getEligibleReviewOrders(
  sellerId: string,
): Promise<EligibleReviewOrder[]> {
  return api<EligibleReviewOrder[]>(
    `/reviews/eligible-orders?sellerId=${encodeURIComponent(sellerId)}`,
  );
}
