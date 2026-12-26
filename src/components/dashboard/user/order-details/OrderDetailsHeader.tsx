import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";
import { OrderDetails } from "./types";
import { OrderStatusBadge } from "../orders/OrderStatusBadge";
import { getBuyerOrderNumber } from "../orders/order-utils";

export function OrderDetailsHeader({ order }: { order: OrderDetails }) {
  return (
    <div className="space-y-4">
      <Link
        href="/dashboard/user/orders"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-leaf"
      >
        <ArrowLeft size={17} />
        Back to My Orders
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Package size={24} className="text-leaf" />
            <h1 className="text-2xl font-bold text-gray-900">
              Order Details
            </h1>
          </div>

          <p className="mt-2 font-mono text-sm text-gray-500">
            Order ID: {getBuyerOrderNumber(order)}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Placed on {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>

        <OrderStatusBadge status={order.orderStatus} />
      </div>
    </div>
  );
}
