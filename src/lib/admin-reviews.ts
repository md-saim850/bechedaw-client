import { api, apiWithMeta } from "@/lib/api";
import type {
  AdminReview,
  AdminReviewDetail,
  AdminReviewsMeta,
  AdminReviewsQuery,
  RemoveAdminReviewResult,
} from "@/components/dashboard/admin/reviews/types";

const DEFAULT_LIMIT = 10;

function buildQueryString(
  query: Record<string, string | number | undefined>,
): string {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
  const value = params.toString();
  return value ? `?${value}` : "";
}

function buildFallbackMeta(
  page: number,
  limit: number,
  itemCount: number,
): AdminReviewsMeta {
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
  };
}

export async function getAdminReviews(
  query: AdminReviewsQuery = {},
): Promise<{ items: AdminReview[]; meta: AdminReviewsMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<AdminReview[], AdminReviewsMeta>(
    `/admin/reviews${buildQueryString({
      q: query.q?.trim(),
      rating:
        query.rating && query.rating !== "all" ? query.rating : undefined,
      page,
      limit,
    })}`,
  );

  const items = Array.isArray(data) ? data : [];
  return {
    items,
    meta: meta ?? buildFallbackMeta(page, limit, items.length),
  };
}

export function getAdminReview(reviewId: string): Promise<AdminReviewDetail> {
  return api<AdminReviewDetail>(
    `/admin/reviews/${encodeURIComponent(reviewId)}`,
  );
}

export function removeAdminReview(
  reviewId: string,
  input: { reason?: string } = {},
): Promise<RemoveAdminReviewResult> {
  return api<RemoveAdminReviewResult>(
    `/admin/reviews/${encodeURIComponent(reviewId)}`,
    {
      method: "DELETE",
      body: JSON.stringify({ reason: input.reason?.trim() ?? "" }),
    },
  );
}
