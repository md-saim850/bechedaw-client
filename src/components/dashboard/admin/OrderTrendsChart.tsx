"use client";

import { ShoppingBag } from "lucide-react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatBDT } from "@/components/dashboard/seller/dashboard-format";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { MonthlyOrderTrend } from "./dashboard-types";

interface OrderTrendsChartProps {
  data: MonthlyOrderTrend[];
}

export function OrderTrendsChart({ data }: OrderTrendsChartProps) {
  const hasActivity = data.some(
    (point) => point.orders > 0 || point.revenue > 0,
  );

  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-gray-900">
          Monthly Order Trends
        </CardTitle>
        <CardDescription>
          Order volume and paid revenue over recent months.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {!data.length || !hasActivity ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-leaf">
              <ShoppingBag size={22} />
            </div>
            <h3 className="mt-4 font-semibold text-gray-900">
              No order activity yet
            </h3>
            <p className="mt-1 max-w-sm text-sm text-gray-500">
              Orders and revenue will appear here as buyers check out.
            </p>
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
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
                  yAxisId="orders"
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  width={40}
                />
                <YAxis
                  yAxisId="revenue"
                  orientation="right"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  tickFormatter={(value) => `৳${Number(value)}`}
                  width={56}
                />
                <Tooltip
                  cursor={{ fill: "#f3f7f5" }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 8px 24px rgba(24,37,31,0.08)",
                    fontSize: 12,
                  }}
                  formatter={(value, name) => {
                    const numeric = Number(value) || 0;
                    return name === "Revenue"
                      ? [formatBDT(numeric), name]
                      : [numeric.toLocaleString("en-BD"), name];
                  }}
                />
                <Bar
                  yAxisId="orders"
                  dataKey="orders"
                  name="Orders"
                  fill="#26734d"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={40}
                />
                <Line
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#18251f"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#18251f", strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
