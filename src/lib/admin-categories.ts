import { api, apiWithMeta } from "@/lib/api";
import type {
  AdminCategoriesMeta,
  AdminCategoriesQuery,
  AdminCategory,
  CategoryPayload,
  DeleteAdminCategoryResult,
} from "@/components/dashboard/admin/categories/types";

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
): AdminCategoriesMeta {
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
  };
}

export async function getAdminCategories(
  query: AdminCategoriesQuery = {},
): Promise<{ items: AdminCategory[]; meta: AdminCategoriesMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<
    AdminCategory[],
    AdminCategoriesMeta
  >(
    `/admin/categories${buildQueryString({
      q: query.q?.trim(),
      status: query.status && query.status !== "all" ? query.status : undefined,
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

export function getAdminCategory(categoryId: string): Promise<AdminCategory> {
  return api<AdminCategory>(
    `/admin/categories/${encodeURIComponent(categoryId)}`,
  );
}

export function createAdminCategory(
  input: CategoryPayload,
): Promise<AdminCategory> {
  return api<AdminCategory>("/admin/categories", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateAdminCategory(
  categoryId: string,
  input: Partial<CategoryPayload>,
): Promise<AdminCategory> {
  return api<AdminCategory>(
    `/admin/categories/${encodeURIComponent(categoryId)}`,
    {
      method: "PATCH",
      body: JSON.stringify(input),
    },
  );
}

export function updateAdminCategoryStatus(
  categoryId: string,
  isActive: boolean,
): Promise<AdminCategory> {
  return api<AdminCategory>(
    `/admin/categories/${encodeURIComponent(categoryId)}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({ isActive }),
    },
  );
}

export function deleteAdminCategory(
  categoryId: string,
): Promise<DeleteAdminCategoryResult> {
  return api<DeleteAdminCategoryResult>(
    `/admin/categories/${encodeURIComponent(categoryId)}`,
    {
      method: "DELETE",
    },
  );
}
