import { Package, ShoppingBag, Store, Users, Wallet } from "lucide-react";

import { formatBDT } from "@/components/dashboard/seller/dashboard-format";
import { AdminStatCard } from "./AdminStatCard";
import type { AdminDashboardStats } from "./dashboard-types";

interface AdminStatsGridProps {
  stats: AdminDashboardStats;
}

function formatCount(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0;
  return safeValue.toLocaleString("en-BD");
}

export function AdminStatsGrid({ stats }: AdminStatsGridProps) {
  return (
    <section
      aria-label="Admin dashboard statistics"
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      <AdminStatCard
        title="Total Users"
        value={formatCount(stats.totalUsers)}
        description="Registered marketplace accounts"
        icon={Users}
      />
      <AdminStatCard
        title="Total Sellers"
        value={formatCount(stats.totalSellers)}
        description="Approved seller accounts"
        icon={Store}
        tone="green"
      />
      <AdminStatCard
        title="Total Listings"
        value={formatCount(stats.totalListings)}
        description="All active and historical listings"
        icon={Package}
      />
      <AdminStatCard
        title="Total Orders"
        value={formatCount(stats.totalOrders)}
        description="Orders placed across the platform"
        icon={ShoppingBag}
      />
      <AdminStatCard
        title="Total Revenue"
        value={formatBDT(stats.totalRevenue)}
        description="Revenue from paid orders"
        icon={Wallet}
        tone="green"
      />
    </section>
  );
}
