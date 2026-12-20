import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, ShoppingBag } from "lucide-react";

import { cn } from "@/lib/utils";
import { formatBDT, formatDashboardDate } from "./dashboard-format";
import type { SellerRecentOrder } from "./dashboard-types";

interface RecentOrdersTableProps {
  orders: SellerRecentOrder[];
}

const paymentStatusStyles: Record<string, string> = {
  paid: "bg-green-50 text-green-700",
  unpaid: "bg-amber-50 text-amber-700",
  pending: "bg-amber-50 text-amber-700",
  failed: "bg-red-50 text-red-700",
  refunded: "bg-gray-100 text-gray-600",
};

const orderStatusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-purple-50 text-purple-700",
  shipped: "bg-indigo-50 text-indigo-700",
  delivered: "bg-green-50 text-green-700",
  completed: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

function StatusBadge({
  status,
  styles,
}: {
  status: string;
  styles: Record<string, string>;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize",
        styles[status] ?? "bg-gray-100 text-gray-600",
      )}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}

export function RecentOrdersTable({ orders }: RecentOrdersTableProps) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest 5 orders received from buyers.
          </p>
        </div>

        <Link
          href="/dashboard/seller/sales"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition hover:underline"
        >
          View All Sales
          <ArrowRight size={16} />
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-leaf">
            <ShoppingBag size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-900">No orders yet</h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            Orders from buyers will appear here as soon as your listings start
            selling.
          </p>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[920px] text-left">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="rounded-l-xl px-4 py-3">Product Image</th>
                <th className="px-4 py-3">Product Name</th>
                <th className="px-4 py-3">Buyer Name</th>
                <th className="px-4 py-3">Order Date</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Payment Status</th>
                <th className="px-4 py-3">Order Status</th>
                <th className="rounded-r-xl px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
                >
                  <td className="px-4 py-4">
                    {order.productImage ? (
                      <Image
                        src={order.productImage}
                        alt={order.productTitle}
                        width={48}
                        height={48}
                        sizes="48px"
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-leaf">
                        <ShoppingBag size={20} />
                      </div>
                    )}
                  </td>

                  <td className="px-4 py-4">
                    <p className="max-w-52 truncate text-sm font-semibold text-gray-900">
                      {order.productTitle}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {order.orderNumber
                        ? `#${order.orderNumber}`
                        : `#${order._id.slice(-6)}`}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-sm text-gray-600">
                    <p className="max-w-40 truncate">{order.buyerName}</p>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                    {formatDashboardDate(order.createdAt)}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-gray-900">
                    {formatBDT(order.amount)}
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge
                      status={order.paymentStatus}
                      styles={paymentStatusStyles}
                    />
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge
                      status={order.orderStatus}
                      styles={orderStatusStyles}
                    />
                  </td>

                  <td className="px-4 py-4">
                    <Link
                      href="/dashboard/seller/sales"
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf"
                    >
                      <Eye size={15} />
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
