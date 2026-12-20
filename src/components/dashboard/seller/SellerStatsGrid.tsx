import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  Package,
  ShoppingCart,
  Truck,
  Wallet,
} from "lucide-react";

import { SellerStatCard } from "./SellerStatCard";
import { formatBDT } from "./dashboard-format";
import type { SellerDashboardStats } from "./dashboard-types";

interface SellerStatsGridProps {
  stats: SellerDashboardStats;
}

export function SellerStatsGrid({ stats }: SellerStatsGridProps) {
  return (
    <section
      aria-label="Seller dashboard statistics"
      className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
    >
      <SellerStatCard
        title="Total Listings"
        value={stats.totalListings}
        description="All listings you have created"
        icon={Package}
      />
      <SellerStatCard
        title="Active Listings"
        value={stats.activeListings}
        description="Currently visible to buyers"
        icon={CheckCircle2}
        tone="green"
      />
      <SellerStatCard
        title="Pending Listings"
        value={stats.pendingListings}
        description="Awaiting approval"
        icon={Clock}
      />
      <SellerStatCard
        title="Sold Listings"
        value={stats.soldListings}
        description="Successfully sold items"
        icon={BadgeCheck}
      />
      <SellerStatCard
        title="Total Orders Received"
        value={stats.totalOrdersReceived}
        description="Orders placed on your listings"
        icon={ShoppingCart}
      />
      <SellerStatCard
        title="Total Sales Revenue"
        value={formatBDT(stats.totalSalesRevenue)}
        description="Revenue from paid orders"
        icon={Wallet}
        tone="green"
      />
      <SellerStatCard
        title="Pending Shipments"
        value={stats.pendingShipments}
        description="Paid orders awaiting shipment"
        icon={Truck}
      />
    </section>
  );
}
