"use client";

import {
  ShoppingBag,
  Wallet,
  Heart,
  Star,
  ArrowUpRight,
} from "lucide-react";

import { DashboardStatCard } from "@/components/dashboard/user/DashboardStatCard";
import { RecentOrders } from "@/components/dashboard/user/RecentOrders";
import { OrderCard } from "@/components/dashboard/user/orders/OrderCard";
import { authClient } from "@/lib/auth-client";

import Link from "next/link";

export default function UserDashboardPage() {
  const { data: session } = authClient.useSession();
  const firstName = session?.user?.name?.trim().split(/\s+/)[0] || "there";

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back, {firstName}! 👋
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Here's what's happening with your account today.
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

      {/* Statistics */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          title="Total Orders"
          value="12"
          description="All orders placed"
          icon={ShoppingBag}
        />

        <DashboardStatCard
          title="Total Spent"
          value="৳85,500"
          description="Total successful payments"
          icon={Wallet}
        />

        <DashboardStatCard
          title="Wishlist Items"
          value="08"
          description="Products saved for later"
          icon={Heart}
        />

        <DashboardStatCard
          title="My Reviews"
          value="06"
          description="Reviews submitted"
          icon={Star}
        />
      </section>

      {/* Recent Orders */}
      <RecentOrders />

      {/* Quick Actions */}
      <section>
        <h3 className="mb-4 text-lg font-bold text-gray-900">
          Quick Actions
        </h3>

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