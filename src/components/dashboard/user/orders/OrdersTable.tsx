import Image from "next/image";
import Link from "next/link";
import { Eye } from "lucide-react";
import { Order } from "./types";
import { OrderStatusBadge } from "./OrderStatusBadge";

export function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[850px] text-left">
        <thead>
          <tr className="border-b bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th className="px-5 py-4">Order</th>
            <th className="px-5 py-4">Product</th>
            <th className="px-5 py-4">Amount</th>
            <th className="px-5 py-4">Payment</th>
            <th className="px-5 py-4">Order Status</th>
            <th className="px-5 py-4">Action</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr
              key={order._id}
              className="border-b last:border-0 hover:bg-gray-50/70"
            >
              <td className="px-5 py-4">
                <p className="font-semibold text-gray-800">
                  #{order.orderNumber}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </td>

              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <Image
                    src={order.listing.image}
                    alt={order.listing.title}
                    width={52}
                    height={52}
                    className="h-12 w-12 rounded-xl object-cover"
                  />

                  <div>
                    <p className="max-w-48 truncate text-sm font-semibold text-gray-800">
                      {order.listing.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Quantity: {order.quantity}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4 font-semibold text-gray-800">
                ৳{order.totalAmount.toLocaleString("en-BD")}
              </td>

              <td className="px-5 py-4">
                <OrderStatusBadge status={order.paymentStatus} />
              </td>

              <td className="px-5 py-4">
                <OrderStatusBadge status={order.orderStatus} />
              </td>

              <td className="px-5 py-4">
                <Link
                  href={`/dashboard/user/orders/${order._id}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-leaf hover:text-leaf"
                >
                  <Eye size={15} />
                  Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}