"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Loader2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import {
  getSellerDashboardStats,
  getSellerRecentOrders,
} from "@/lib/seller-dashboard";
import { DashboardWelcome } from "./DashboardWelcome";
import { RecentListings } from "./RecentListings";
import { RecentOrdersTable } from "./RecentOrdersTable";
import { SalesSummary } from "./SalesSummary";
import { SellerStatsGrid } from "./SellerStatsGrid";
import type {
  SellerDashboardStatsResponse,
  SellerRecentOrder,
} from "./dashboard-types";

function OverviewSkeleton() {
  return (
    <div
      className="space-y-6"
      aria-busy="true"
      aria-label="Loading seller dashboard"
    >
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="h-12 w-12 animate-pulse rounded-xl bg-gray-100" />
            <div className="mt-5 h-3 w-1/2 animate-pulse rounded bg-gray-100" />
            <div className="mt-3 h-7 w-1/3 animate-pulse rounded bg-gray-100" />
            <div className="mt-3 h-3 w-2/3 animate-pulse rounded bg-gray-100" />
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="h-5 w-36 animate-pulse rounded bg-gray-100" />
          <div className="mt-6 space-y-3">
            {[0, 1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-14 animate-pulse rounded-xl bg-gray-100"
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="h-5 w-36 animate-pulse rounded bg-gray-100" />
          <div className="mt-6 space-y-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-16 animate-pulse rounded-xl bg-gray-100"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SellerDashboardOverview() {
  const { data: session } = authClient.useSession();
  const [statsData, setStatsData] =
    useState<SellerDashboardStatsResponse | null>(null);
  const [recentOrders, setRecentOrders] = useState<SellerRecentOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const firstName = session?.user?.name?.trim().split(/\s+/)[0];

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [stats, orders] = await Promise.all([
        getSellerDashboardStats(),
        getSellerRecentOrders(),
      ]);
      setStatsData(stats);
      setRecentOrders(orders);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load seller dashboard",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  return (
    <div className="space-y-6 sm:space-y-8">
      <DashboardWelcome name={firstName} />

      {loading ? (
        <OverviewSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load your dashboard
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error}
          </p>

          <Button
            type="button"
            onClick={() => void loadDashboard()}
            className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw />
            Try again
          </Button>
        </div>
      ) : statsData ? (
        <>
          <SellerStatsGrid stats={statsData.stats} />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
            <RecentOrdersTable orders={recentOrders} />
            <RecentListings listings={statsData.recentListings} />
          </div>

          <SalesSummary sales={statsData.salesSummary} />
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-4 py-12 text-center">
          <Loader2 size={24} className="animate-spin text-leaf" />
          <p className="mt-3 text-sm text-gray-500">
            Preparing your dashboard...
          </p>
        </div>
      )}
    </div>
  );
}
