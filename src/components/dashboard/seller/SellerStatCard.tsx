import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface SellerStatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  percentageChange?: number;
  tone?: "green" | "neutral";
}

export function SellerStatCard({
  title,
  value,
  icon: Icon,
  description,
  percentageChange,
  tone = "neutral",
}: SellerStatCardProps) {
  const hasChange =
    typeof percentageChange === "number" &&
    Number.isFinite(percentageChange);
  const isPositive = hasChange && percentageChange >= 0;
  const isZero = hasChange && percentageChange === 0;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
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

        {hasChange && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
              isZero
                ? "bg-gray-100 text-gray-600"
                : isPositive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600",
            )}
          >
            {!isZero &&
              (isPositive ? (
                <ArrowUpRight size={13} />
              ) : (
                <ArrowDownRight size={13} />
              ))}
            {Math.abs(percentageChange)}%
          </span>
        )}
      </div>

      <p className="mt-5 text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>

      {description && (
        <p className="mt-2 text-xs text-gray-400">{description}</p>
      )}
    </div>
  );
}
