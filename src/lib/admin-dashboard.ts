import { api } from "@/lib/api";
import type {
  AdminDashboardStatsResponse,
  AdminRecentOrder,
  AdminRecentSellerApplication,
} from "@/components/dashboard/admin/dashboard-types";

export function getAdminDashboardStats(
  months = 6,
): Promise<AdminDashboardStatsResponse> {
  return api<AdminDashboardStatsResponse>(
    `/admin/dashboard/stats?months=${encodeURIComponent(String(months))}`,
  );
}

export function getAdminRecentOrders(
  limit = 5,
): Promise<AdminRecentOrder[]> {
  return api<AdminRecentOrder[]>(
    `/admin/dashboard/recent-orders?limit=${encodeURIComponent(String(limit))}`,
  );
}

export function getAdminRecentSellerApplications(
  limit = 5,
): Promise<AdminRecentSellerApplication[]> {
  return api<AdminRecentSellerApplication[]>(
    `/admin/dashboard/recent-seller-applications?limit=${encodeURIComponent(String(limit))}`,
  );
}
