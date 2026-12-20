import { Award, MessageSquareText, Star } from "lucide-react";

import { DashboardStatCard } from "@/components/dashboard/user/DashboardStatCard";

interface ReviewStatsProps {
  total: number;
  average: number;
  fiveStar: number;
}

export function ReviewStats({ total, average, fiveStar }: ReviewStatsProps) {
  const averageLabel = total > 0 && Number.isFinite(average)
    ? average.toFixed(1)
    : "0.0";

  return (
    <section className="grid gap-5 sm:grid-cols-3">
      <DashboardStatCard
        title="Total Reviews"
        value={String(total)}
        description="Reviews you have submitted"
        icon={MessageSquareText}
      />

      <DashboardStatCard
        title="Average Rating"
        value={averageLabel}
        description="Average score out of 5"
        icon={Star}
      />

      <DashboardStatCard
        title="Five-Star Reviews"
        value={String(fiveStar)}
        description="Orders you rated five stars"
        icon={Award}
      />
    </section>
  );
}
