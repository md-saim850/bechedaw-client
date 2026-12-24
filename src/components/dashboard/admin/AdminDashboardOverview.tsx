"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Loader2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  getAdminDashboardStats,
  getAdminRecentOrders,
  getAdminRecentSellerApplications,
} from "@/lib/admin-dashboard";
import { AdminStatsGrid } from "./AdminStatsGrid";
import { ListingTrendsChart } from "./ListingTrendsChart";
import { OrderTrendsChart } from "./OrderTrendsChart";
import { RecentOrdersTable } from "./RecentOrdersTable";
import { RecentSellerApplications } from "./RecentSellerApplications";
import type {
  AdminDashboardStatsResponse,
  AdminRecentOrder,
  AdminRecentSellerApplication,
} from "./dashboard-types";

function OverviewSkeleton() {
  return (
    <div
      className="space-y-6"
      aria-busy="true"
      aria-label="Loading admin dashboard"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {[0, 1, 2, 3, 4].map((item) => (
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

      <div className="grid gap-6 xl:grid-cols-2">
        {[0, 1].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="h-5 w-44 animate-pulse rounded bg-gray-100" />
            <div className="mt-2 h-3 w-64 max-w-full animate-pulse rounded bg-gray-100" />
            <div className="mt-6 h-[280px] animate-pulse rounded-xl bg-gray-100" />
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        {[0, 1].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="h-5 w-40 animate-pulse rounded bg-gray-100" />
            <div className="mt-6 space-y-3">
              {[0, 1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="h-14 animate-pulse rounded-xl bg-gray-100"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminDashboardOverview() {
  const [statsData, setStatsData] =
    useState<AdminDashboardStatsResponse | null>(null);
  const [recentOrders, setRecentOrders] = useState<AdminRecentOrder[]>([]);
  const [recentApplications, setRecentApplications] = useState<
    AdminRecentSellerApplication[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [stats, orders, applications] = await Promise.all([
        getAdminDashboardStats(),
        getAdminRecentOrders(),
        getAdminRecentSellerApplications(),
      ]);
      setStatsData(stats);
      setRecentOrders(orders);
      setRecentApplications(applications);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load admin dashboard",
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
      <div>
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Admin Overview
        </h1>
        <p className="mt-2 text-gray-600">
          Moderation, users, transactions and platform analytics.
        </p>
      </div>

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
            Couldn&apos;t load the admin dashboard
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
          <AdminStatsGrid stats={statsData.stats} />

          <div className="grid gap-6 xl:grid-cols-2">
            <ListingTrendsChart data={statsData.listingTrends} />
            <OrderTrendsChart data={statsData.orderTrends} />
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <RecentOrdersTable orders={recentOrders} />
            <RecentSellerApplications applications={recentApplications} />
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-4 py-12 text-center">
          <Loader2 size={24} className="animate-spin text-leaf" />
          <p className="mt-3 text-sm text-gray-500">
            Preparing the admin dashboard...
          </p>
        </div>
      )}
    </div>
  );
}
