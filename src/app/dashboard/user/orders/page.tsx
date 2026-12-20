"use client";

import { useMemo, useState } from "react";
import { PackageOpen } from "lucide-react";

import { OrdersHeader } from "@/components/dashboard/user/orders/OrdersHeader";
import { OrdersStats } from "@/components/dashboard/user/orders/OrdersStats";
import { OrdersFilters } from "@/components/dashboard/user/orders/OrdersFilters";
import { OrdersTable } from "@/components/dashboard/user/orders/OrdersTable";
import { Order } from "@/components/dashboard/user/orders/types";
import { OrderCard } from "@/components/dashboard/user/orders/OrderCard";

// Demo data - replace with Express API data.
const orders: Order[] = [
  {
    _id: "order001",
    orderNumber: "BCD-1001",
    listing: {
      _id: "listing001",
      title: "Apple iPhone 13 Pro 128GB",
      image: "https://images.unsplash.com/photo-1632633173522-1f1b7e8f5c4d?w=200",
    },
    quantity: 1,
    totalAmount: 65000,
    paymentStatus: "paid",
    orderStatus: "delivered",
    createdAt: "2026-12-15",
  },
  {
    _id: "order002",
    orderNumber: "BCD-1002",
    listing: {
      _id: "listing002",
      title: "Wireless Gaming Headphones",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200",
    },
    quantity: 1,
    totalAmount: 3500,
    paymentStatus: "paid",
    orderStatus: "shipped",
    createdAt: "2026-12-17",
  },
  {
    _id: "order003",
    orderNumber: "BCD-1003",
    listing: {
      _id: "listing003",
      title: "Mechanical RGB Gaming Keyboard",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200",
    },
    quantity: 1,
    totalAmount: 4200,
    paymentStatus: "pending",
    orderStatus: "pending",
    createdAt: "2026-12-18",
  },
];

export default function MyOrdersPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
        order.listing.title.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "all" || order.orderStatus === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  return (
    <div className="space-y-7">
      <OrdersHeader />

      <OrdersStats />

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
            {filteredOrders.length} orders found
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

          <h3 className="font-bold text-gray-900">
            No orders found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Try changing your search or filter.
          </p>
        </div>
      )}
    </section>
    </div>
  );
}