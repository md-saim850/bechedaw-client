import Image from "next/image";
import Link from "next/link";
import { Eye, CalendarDays, CreditCard } from "lucide-react";

import { Order } from "./types";
import { OrderStatusBadge } from "./OrderStatusBadge";

export function OrderCard({ order }: { order: Order }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* Order Header */}
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
        <div>
          <p className="text-xs text-gray-400">Order ID</p>
          <h3 className="mt-1 font-bold text-gray-800">
            #{order.orderNumber}
          </h3>
        </div>

        <OrderStatusBadge status={order.orderStatus} />
      </div>

      {/* Product */}
      <div className="flex gap-3 py-4">
        <Image
          src={order.listing.image}
          alt={order.listing.title}
          width={80}
          height={80}
          className="h-20 w-20 rounded-xl border object-cover"
        />

        <div className="min-w-0 flex-1">
          <h4 className="line-clamp-2 text-sm font-semibold text-gray-800">
            {order.listing.title}
          </h4>

          <p className="mt-2 text-xs text-gray-500">
            Quantity: {order.quantity}
          </p>

          <p className="mt-2 font-bold text-leaf">
            ৳{order.totalAmount.toLocaleString("en-BD")}
          </p>
        </div>
      </div>

      {/* Order Information */}
      <div className="grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-3">
        <div>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <CalendarDays size={13} />
            Order Date
          </div>
          <p className="mt-1 text-sm font-medium text-gray-700">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <CreditCard size={13} />
            Payment
          </div>
          <div className="mt-1">
            <OrderStatusBadge status={order.paymentStatus} />
          </div>
        </div>
      </div>

      {/* Action */}
      <Link
        href={`/dashboard/user/orders/${order._id}`}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-leaf py-3 text-sm font-semibold text-leaf transition hover:bg-leaf hover:text-white"
      >
        <Eye size={17} />
        View Order Details
      </Link>
    </div>
  );
}