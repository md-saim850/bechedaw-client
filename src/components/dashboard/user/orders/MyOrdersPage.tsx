"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  PackageOpen,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getBuyerOrders } from "@/lib/buyer-orders";
import { OrdersHeader } from "./OrdersHeader";
import { OrdersStats } from "./OrdersStats";
import { OrdersFilters } from "./OrdersFilters";
import { OrdersTable } from "./OrdersTable";
import { OrderCard } from "./OrderCard";
import type { Order } from "./types";

function OrdersSkeleton() {
  return (
    <div className="space-y-7" aria-busy="true" aria-label="Loading your orders">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className="h-[150px] animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm"
          />
        ))}
      </div>
      <div className="h-20 animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />
      <div className="h-72 animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />
    </div>
  );
}

export function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setOrders([]);

    getBuyerOrders()
      .then((result) => {
        if (!active) return;
        setOrders(Array.isArray(result) ? result : []);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load your orders.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const handleRetry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesSearch =
        !query ||
        order._id.toLowerCase().includes(query) ||
        (order.orderNumber ?? "").toLowerCase().includes(query) ||
        order.listing.title.toLowerCase().includes(query);

      const matchesStatus =
        status === "all" || order.orderStatus === status;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, status]);

  if (loading) {
    return (
      <div className="space-y-7">
        <OrdersHeader />
        <OrdersSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-7">
        <OrdersHeader />
        <div
          role="alert"
          className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertTriangle size={26} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Unable to load your orders
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error}
          </p>
          <Button
            type="button"
            onClick={handleRetry}
            className="mt-5 rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw size={15} />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <OrdersHeader />

      <OrdersStats orders={orders} />

      <OrdersFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-5">
          <div>
            <h2 className="font-bold text-gray-900">All Orders</h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredOrders.length}{" "}
              {filteredOrders.length === 1 ? "order" : "orders"} found
            </p>
          </div>
        </div>

        {filteredOrders.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block">
              <OrdersTable orders={filteredOrders} />
            </div>

            {/* Mobile Order Cards */}
            <div className="grid gap-4 p-4 md:hidden">
              {filteredOrders.map((order) => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <PackageOpen size={40} className="mb-4 text-gray-300" />

            <h3 className="font-bold text-gray-900">No orders found</h3>

            <p className="mt-2 text-sm text-gray-500">
              {orders.length === 0
                ? "You have not placed any orders yet."
                : "Try changing your search or filter."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
