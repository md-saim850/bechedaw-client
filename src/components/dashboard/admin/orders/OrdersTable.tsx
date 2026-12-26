"use client";

import { useState } from "react";
import { Eye, ImageOff, RotateCcw, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/components/dashboard/seller/sales/OrderStatusBadge";
import { PaymentStatusBadge } from "@/components/dashboard/seller/sales/PaymentStatusBadge";
import { cn } from "@/lib/utils";
import {
  formatBDT,
  formatDashboardDate,
  getDisplayOrderId,
} from "./order-utils";
import type { AdminOrder } from "./types";

interface OrdersTableProps {
  orders: AdminOrder[];
  disabled?: boolean;
  onView: (order: AdminOrder) => void;
  onRefund: (order: AdminOrder) => void;
}

function OrderThumbnail({ order }: { order: AdminOrder }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-mint text-leaf">
      {order.productImage && !imageFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={order.productImage}
          alt={order.productTitle}
          className="h-12 w-12 object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : order.productImage ? (
        <ImageOff size={19} aria-hidden="true" />
      ) : (
        <ShoppingBag size={19} aria-hidden="true" />
      )}
    </div>
  );
}

function getRefundActionTitle(order: AdminOrder): string {
  if (order.refund.status === "processed") return "Order has already been refunded";
  if (order.refund.status === "processing") {
    return "Stripe is processing a refund for this order";
  }
  if (order.refund.status === "failed" && order.refund.eligible) {
    return "Retry Stripe refund for this order";
  }
  if (order.refund.status === "partial" && order.refund.eligible) {
    return "Process another Stripe refund for the remaining balance";
  }
  if (order.refund.eligible) return "Process refund via Stripe for this order";
  return order.refund.ineligibleReason ?? "Order is not eligible for a refund";
}

export function OrdersTable({
  orders,
  disabled = false,
  onView,
  onRefund,
}: OrdersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1160px] text-left">
        <caption className="sr-only">
          All marketplace orders with product, order ID, buyer, seller, amount,
          payment status, order status, date and actions
        </caption>
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th scope="col" className="rounded-l-xl px-4 py-3">
              Order
            </th>
            <th scope="col" className="px-4 py-3">
              Buyer
            </th>
            <th scope="col" className="px-4 py-3">
              Seller
            </th>
            <th scope="col" className="px-4 py-3">
              Amount
            </th>
            <th scope="col" className="px-4 py-3">
              Payment
            </th>
            <th scope="col" className="px-4 py-3">
              Order Status
            </th>
            <th scope="col" className="px-4 py-3">
              Date
            </th>
            <th scope="col" className="rounded-r-xl px-4 py-3 text-right">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => {
            const displayId = getDisplayOrderId(order);
            const sellerName = order.seller.businessName || order.seller.name;
            const refundTitle = getRefundActionTitle(order);

            return (
              <tr
                key={order._id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <OrderThumbnail order={order} />
                    <div className="min-w-0">
                      <p className="max-w-56 truncate text-sm font-semibold text-gray-900">
                        {order.productTitle}
                      </p>
                      <p className="mt-0.5 max-w-56 truncate font-mono text-xs text-gray-500">
                        {displayId}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="min-w-0">
                    <p className="max-w-40 truncate text-sm font-medium text-gray-800">
                      {order.buyer.name}
                    </p>
                    <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
                      {order.buyer.email || order.buyer.phone || "No contact info"}
                    </p>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="min-w-0">
                    <p className="max-w-40 truncate text-sm font-medium text-gray-800">
                      {sellerName}
                    </p>
                    <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
                      {order.seller.email ||
                        order.seller.phone ||
                        order.seller.name}
                    </p>
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <p className="text-sm font-semibold text-gray-900">
                    {formatBDT(order.amount)}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    Qty {order.quantity}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <PaymentStatusBadge status={order.paymentStatus} />
                    {order.refund.status === "partial" ? (
                      <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-semibold text-leaf ring-1 ring-inset ring-green-200">
                        Partially refunded
                      </span>
                    ) : order.refund.status === "requested" ? (
                      <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
                        Refund requested
                      </span>
                    ) : order.refund.status === "processing" ? (
                      <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
                        Refund processing
                      </span>
                    ) : order.refund.status === "failed" ? (
                      <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 ring-1 ring-inset ring-red-200">
                        Refund failed
                      </span>
                    ) : null}
                  </div>
                </td>

                <td className="px-4 py-4">
                  <OrderStatusBadge status={order.orderStatus} />
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                  {formatDashboardDate(order.createdAt)}
                </td>

                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => onView(order)}
                      disabled={disabled}
                      title="View order details"
                      aria-label={`View order ${displayId}`}
                      className="h-8 w-8 rounded-lg border-gray-200 text-gray-600 hover:border-leaf hover:text-leaf"
                    >
                      <Eye size={14} />
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => onRefund(order)}
                      disabled={disabled || !order.refund.eligible}
                      title={refundTitle}
                      aria-label={`Process refund for order ${displayId}`}
                      className={cn(
                        "h-8 w-8 rounded-lg",
                        order.refund.eligible
                          ? "border-amber-200 text-amber-700 hover:bg-amber-50 hover:text-amber-800"
                          : "border-gray-200 text-gray-400",
                      )}
                    >
                      <RotateCcw size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
