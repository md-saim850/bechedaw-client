import { api, apiWithMeta } from "@/lib/api";
import type {
  AdminUser,
  AdminUserDetail,
  AdminUserOrder,
  AdminUserOrdersQuery,
  AdminUsersMeta,
  AdminUsersQuery,
} from "@/components/dashboard/admin/users/types";

const DEFAULT_LIMIT = 10;
const DEFAULT_ORDER_LIMIT = 5;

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
  query: { page?: number; limit?: number },
  requestedLimit: number,
  itemCount: number,
): AdminUsersMeta {
  const page = query.page ?? 1;
  const limit = query.limit ?? requestedLimit;
  return {
    page,
    limit,
    total: itemCount,
    totalPages: itemCount > 0 ? 1 : 0,
    hasNextPage: false,
    hasPreviousPage: page > 1,
  };
}

export async function getAdminUsers(
  query: AdminUsersQuery = {},
): Promise<{ items: AdminUser[]; meta: AdminUsersMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_LIMIT;
  const { data, meta } = await apiWithMeta<AdminUser[], AdminUsersMeta>(
    `/admin/users${buildQueryString({
      q: query.q?.trim(),
      page,
      limit,
    })}`,
  );

  const items = Array.isArray(data) ? data : [];
  return {
    items,
    meta: meta ?? buildFallbackMeta({ page, limit }, DEFAULT_LIMIT, items.length),
  };
}

export function getAdminUser(userId: string): Promise<AdminUserDetail> {
  return api<AdminUserDetail>(
    `/admin/users/${encodeURIComponent(userId)}`,
  );
}

export async function getAdminUserOrders(
  userId: string,
  query: AdminUserOrdersQuery = {},
): Promise<{ items: AdminUserOrder[]; meta: AdminUsersMeta }> {
  const page = query.page ?? 1;
  const limit = query.limit ?? DEFAULT_ORDER_LIMIT;
  const { data, meta } = await apiWithMeta<AdminUserOrder[], AdminUsersMeta>(
    `/admin/users/${encodeURIComponent(userId)}/orders${buildQueryString({
      page,
      limit,
    })}`,
  );

  const items = Array.isArray(data) ? data : [];
  return {
    items,
    meta:
      meta ??
      buildFallbackMeta(
        { page, limit },
        DEFAULT_ORDER_LIMIT,
        items.length,
      ),
  };
}

export function updateAdminUserBanStatus(
  userId: string,
  isBanned: boolean,
): Promise<AdminUser> {
  return api<AdminUser>(
    `/admin/users/${encodeURIComponent(userId)}/ban`,
    {
      method: "PATCH",
      body: JSON.stringify({ isBanned }),
    },
  );
}

export function promoteAdminUserToSeller(
  userId: string,
): Promise<AdminUser> {
  return api<AdminUser>(
    `/admin/users/${encodeURIComponent(userId)}/promote`,
    { method: "PATCH" },
  );
}
