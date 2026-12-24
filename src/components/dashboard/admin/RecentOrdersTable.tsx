import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

import {
  formatBDT,
  formatDashboardDate,
} from "@/components/dashboard/seller/dashboard-format";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AdminRecentOrder } from "./dashboard-types";

interface RecentOrdersTableProps {
  orders: AdminRecentOrder[];
}

const paymentStatusStyles: Record<string, string> = {
  paid: "bg-green-50 text-green-700 border-green-100",
  unpaid: "bg-amber-50 text-amber-700 border-amber-100",
  pending: "bg-amber-50 text-amber-700 border-amber-100",
  failed: "bg-red-50 text-red-700 border-red-100",
  refunded: "bg-gray-100 text-gray-600 border-gray-200",
};

const orderStatusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-100",
  confirmed: "bg-blue-50 text-blue-700 border-blue-100",
  processing: "bg-purple-50 text-purple-700 border-purple-100",
  shipped: "bg-indigo-50 text-indigo-700 border-indigo-100",
  delivered: "bg-green-50 text-green-700 border-green-100",
  completed: "bg-green-50 text-green-700 border-green-100",
  cancelled: "bg-red-50 text-red-700 border-red-100",
};

function StatusBadge({
  status,
  styles,
}: {
  status: string;
  styles: Record<string, string>;
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold capitalize",
        styles[status] ?? "bg-gray-100 text-gray-600 border-gray-200",
      )}
    >
      {status.replace(/_/g, " ")}
    </Badge>
  );
}

export function RecentOrdersTable({ orders }: RecentOrdersTableProps) {
  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-sm">
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-lg font-bold text-gray-900">
            Recent Orders
          </CardTitle>
          <CardDescription className="mt-1">
            Latest 5 orders placed on the platform.
          </CardDescription>
        </div>

        <Link
          href="/dashboard/admin/orders"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition hover:underline"
        >
          View All Orders
          <ArrowRight size={16} />
        </Link>
      </CardHeader>

      <CardContent>
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-leaf">
              <ShoppingBag size={22} />
            </div>
            <h3 className="mt-4 font-semibold text-gray-900">No orders yet</h3>
            <p className="mt-1 max-w-sm text-sm text-gray-500">
              Orders from buyers will appear here once checkout activity
              begins.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <th className="rounded-l-xl px-4 py-3">Product</th>
                  <th className="px-4 py-3">Buyer</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="rounded-r-xl px-4 py-3">Order Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {order.productImage ? (
                          <Image
                            src={order.productImage}
                            alt={order.productTitle}
                            width={48}
                            height={48}
                            sizes="48px"
                            className="h-12 w-12 shrink-0 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                            <ShoppingBag size={20} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="max-w-52 truncate text-sm font-semibold text-gray-900">
                            {order.productTitle}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {order.orderNumber
                              ? `#${order.orderNumber}`
                              : `#${order._id.slice(-6)}`}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      <p className="max-w-40 truncate font-medium text-gray-700">
                        {order.buyerName}
                      </p>
                      {order.buyerEmail && (
                        <p className="mt-1 max-w-44 truncate text-xs text-gray-400">
                          {order.buyerEmail}
                        </p>
                      )}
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
