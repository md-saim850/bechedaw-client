import { CheckCircle2, Heart, PackageX } from "lucide-react";

import { DashboardStatCard } from "@/components/dashboard/user/DashboardStatCard";

interface WishlistStatsProps {
  total: number;
  available: number;
  unavailable: number;
}

export function WishlistStats({
  total,
  available,
  unavailable,
}: WishlistStatsProps) {
  return (
    <section className="grid gap-5 sm:grid-cols-3">
      <DashboardStatCard
        title="Total Saved Items"
        value={String(total)}
        description="Products saved for later"
        icon={Heart}
      />

      <DashboardStatCard
        title="Available Items"
        value={String(available)}
        description="Ready to purchase right now"
        icon={CheckCircle2}
      />

      <DashboardStatCard
        title="Unavailable Items"
        value={String(unavailable)}
        description="Sold, removed or inactive listings"
        icon={PackageX}
      />
    </section>
  );
}
