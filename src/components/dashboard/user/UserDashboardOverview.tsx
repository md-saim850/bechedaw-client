"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Heart,
  RotateCcw,
  ShoppingBag,
  Star,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { getBuyerDashboardOverview } from "@/lib/users";
import type { BuyerDashboardOverview } from "./dashboard-types";
import { DashboardStatCard } from "./DashboardStatCard";
import { RecentOrders } from "./RecentOrders";
import { RecentReviews } from "./RecentReviews";

function OverviewSkeleton() {
  return (
    <div
      className="space-y-8"
      aria-busy="true"
      aria-label="Loading buyer dashboard"
    >
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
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

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        {[0, 1].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="h-5 w-40 animate-pulse rounded bg-gray-100" />
            <div className="mt-2 h-3 w-56 animate-pulse rounded bg-gray-100" />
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

export function UserDashboardOverview() {
  const { data: session } = authClient.useSession();
  const firstName = session?.user?.name?.trim().split(/\s+/)[0] || "there";

  const [overview, setOverview] = useState<BuyerDashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getBuyerDashboardOverview();
      setOverview(data);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your dashboard overview.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back, {firstName}!
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Here&apos;s what&apos;s happening with your account today.
          </p>
        </div>

        <Link
          href="/"
          className="flex w-fit items-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf/90"
        >
          Explore Marketplace
          <ArrowUpRight size={17} />
        </Link>
      </section>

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

          <h3 className="mt-4 text-lg font-bold text-gray-900">
            Couldn&apos;t load your dashboard
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error}
          </p>

          <Button
            type="button"
            onClick={() => void loadOverview()}
            className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw />
            Try again
          </Button>
        </div>
      ) : overview ? (
        <>
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <DashboardStatCard
              title="Total Orders"
              value={overview.totalOrders.toLocaleString("en-BD")}
              description="All orders placed"
              icon={ShoppingBag}
            />

            <DashboardStatCard
              title="Total Amount Spent"
              value={`৳${overview.totalAmountSpent.toLocaleString("en-BD")}`}
              description="Total successful payments"
              icon={Wallet}
            />

            <DashboardStatCard
              title="Wishlist Items"
              value={overview.wishlistCount.toLocaleString("en-BD")}
              description="Products saved for later"
              icon={Heart}
            />

            <DashboardStatCard
              title="My Reviews"
              value={overview.totalReviews.toLocaleString("en-BD")}
              description="Reviews submitted"
              icon={Star}
            />
          </section>

          <section className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <RecentOrders orders={overview.recentOrders} />
            <RecentReviews reviews={overview.recentReviews} />
          </section>
        </>
      ) : null}

      <section>
        <h3 className="mb-4 text-lg font-bold text-gray-900">Quick Actions</h3>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/dashboard/user/orders"
            className="rounded-2xl border bg-white p-5 transition hover:border-green-300 hover:shadow-sm"
          >
            <ShoppingBag className="mb-3 text-leaf" size={25} />
            <h4 className="font-semibold">Track My Orders</h4>
            <p className="mt-1 text-sm text-gray-500">
              Check your order status and delivery.
            </p>
          </Link>

          <Link
            href="/dashboard/user/reviews"
            className="rounded-2xl border bg-white p-5 transition hover:border-green-300 hover:shadow-sm"
          >
            <Star className="mb-3 text-leaf" size={25} />
            <h4 className="font-semibold">My Reviews</h4>
            <p className="mt-1 text-sm text-gray-500">
              Manage your product reviews.
            </p>
          </Link>

          <Link
            href="/dashboard/user/become-seller"
            className="rounded-2xl border bg-white p-5 transition hover:border-green-300 hover:shadow-sm"
          >
            <ShoppingBag className="mb-3 text-leaf" size={25} />
            <h4 className="font-semibold">Become a Seller</h4>
            <p className="mt-1 text-sm text-gray-500">
              Start selling products on Bechedaw.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
