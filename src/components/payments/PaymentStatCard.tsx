import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type PaymentStatTone = "green" | "amber" | "red" | "slate" | "neutral";

const TONE_STYLES: Record<PaymentStatTone, string> = {
  green: "bg-mint text-leaf",
  amber: "bg-amber-50 text-amber-600",
  red: "bg-red-50 text-red-600",
  slate: "bg-slate-100 text-slate-600",
  neutral: "bg-gray-100 text-gray-600",
};

interface PaymentStatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  tone?: PaymentStatTone;
  className?: string;
}

export function PaymentStatCard({
  title,
  value,
  icon: Icon,
  description,
  tone = "neutral",
  className,
}: PaymentStatCardProps) {
  return (
    <Card
      className={cn(
        "rounded-2xl border-gray-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      <CardContent className="p-5">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl",
            TONE_STYLES[tone],
          )}
        >
          <Icon size={20} aria-hidden="true" />
        </div>

        <p className="mt-4 text-sm font-medium text-gray-500">{title}</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>

        {description ? (
          <p className="mt-1.5 text-xs text-gray-400">{description}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
