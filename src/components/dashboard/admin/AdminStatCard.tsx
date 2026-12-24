import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AdminStatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  tone?: "green" | "neutral";
}

export function AdminStatCard({
  title,
  value,
  icon: Icon,
  description,
  tone = "neutral",
}: AdminStatCardProps) {
  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <CardContent className="p-5">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl",
            tone === "green"
              ? "bg-mint text-leaf"
              : "bg-gray-100 text-gray-600",
          )}
        >
          <Icon size={22} />
        </div>

        <p className="mt-5 text-sm font-medium text-gray-500">{title}</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>

        {description && (
          <p className="mt-2 text-xs text-gray-400">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
