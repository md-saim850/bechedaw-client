import { api } from "@/lib/api";
import type {
  SellerDashboardStatsResponse,
  SellerRecentOrder,
} from "@/components/dashboard/seller/dashboard-types";

export function getSellerDashboardStats(): Promise<SellerDashboardStatsResponse> {
  return api<SellerDashboardStatsResponse>("/seller/dashboard/stats");
}

export function getSellerRecentOrders(): Promise<SellerRecentOrder[]> {
  return api<SellerRecentOrder[]>("/seller/dashboard/recent-orders");
}
