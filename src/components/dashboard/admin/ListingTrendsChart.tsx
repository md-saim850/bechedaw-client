"use client";

import { Package } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { MonthlyListingTrend } from "./dashboard-types";

interface ListingTrendsChartProps {
  data: MonthlyListingTrend[];
}

export function ListingTrendsChart({ data }: ListingTrendsChartProps) {
  const hasActivity = data.some((point) => point.listings > 0);

  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-gray-900">
          Monthly Listing Trends
        </CardTitle>
        <CardDescription>
          New listings created on the marketplace each month.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {!data.length || !hasActivity ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-leaf">
              <Package size={22} />
            </div>
            <h3 className="mt-4 font-semibold text-gray-900">
              No listing activity yet
            </h3>
            <p className="mt-1 max-w-sm text-sm text-gray-500">
              New listings will appear here as sellers publish items.
            </p>
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eef2f0"
                />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  width={40}
                />
                <Tooltip
                  cursor={{ fill: "#f3f7f5" }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 8px 24px rgba(24,37,31,0.08)",
                    fontSize: 12,
                  }}
                  formatter={(value) => [
                    Number(value).toLocaleString("en-BD"),
                    "Listings",
                  ]}
                />
                <Bar
                  dataKey="listings"
                  fill="#26734d"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={44}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
