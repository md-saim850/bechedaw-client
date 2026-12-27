import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package, ShoppingBag } from "lucide-react";

import type { BuyerDashboardRecentOrder } from "./dashboard-types";
import { OrderStatusBadge } from "./orders/OrderStatusBadge";
import type { OrderStatus, PaymentStatus } from "./orders/types";

interface RecentOrdersProps {
  orders: BuyerDashboardRecentOrder[];
}

const VALID_ORDER_STATUSES = new Set<OrderStatus>([
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
]);

const VALID_PAYMENT_STATUSES = new Set<PaymentStatus>([
  "unpaid",
  "pending",
  "paid",
  "failed",
  "refunded",
]);

function normalizeOrderStatus(status: string): OrderStatus {
  const lower = status.toLowerCase() as OrderStatus;
  return VALID_ORDER_STATUSES.has(lower) ? lower : "pending";
}

function normalizePaymentStatus(status: string): PaymentStatus {
  const lower = status.toLowerCase() as PaymentStatus;
  return VALID_PAYMENT_STATUSES.has(lower) ? lower : "unpaid";
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime()) || date.getTime() === 0) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-gray-900">Recent Orders</h3>
          <p className="mt-0.5 text-xs text-gray-500">
            Your latest marketplace purchases
          </p>
        </div>

        <Link
          href="/dashboard/user/orders"
          className="flex items-center gap-1 text-sm font-medium text-leaf hover:underline"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 px-4 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-leaf">
            <ShoppingBag size={22} />
          </div>
          <p className="mt-3 text-sm font-semibold text-gray-900">
            No orders yet
          </p>
          <p className="mt-1 text-xs text-gray-500">
            When you purchase items, your recent orders will appear here.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-leaf px-4 py-2 text-xs font-semibold text-white transition hover:bg-leaf/90"
          >
            Explore Marketplace
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b text-xs text-gray-400">
                <th className="pb-3 font-medium">Listing</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Payment</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-b last:border-0">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 text-gray-400">
                        {order.listing.image ? (
                          <Image
                            src={order.listing.image}
                            alt={order.listing.title}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        ) : (
                          <Package size={18} />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="max-w-[220px] truncate font-medium text-gray-900">
                          {order.listing.title}
                        </p>
                        <p className="text-xs text-gray-400">
                          {order.orderNumber
                            ? `#${order.orderNumber.replace(/^#/, "")}`
                            : `#${order._id.slice(-8).toUpperCase()}`}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 font-semibold text-gray-900">
                    ৳{order.amount.toLocaleString("en-BD")}
                  </td>

                  <td className="py-4">
                    <OrderStatusBadge
                      status={normalizePaymentStatus(order.paymentStatus)}
                    />
                  </td>

                  <td className="py-4">
                    <OrderStatusBadge
                      status={normalizeOrderStatus(order.orderStatus)}
                    />
                  </td>

                  <td className="py-4 text-xs text-gray-500">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="py-4 text-right">
                    <Link
                      href={`/dashboard/user/orders/${order._id}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:border-leaf hover:text-leaf"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
