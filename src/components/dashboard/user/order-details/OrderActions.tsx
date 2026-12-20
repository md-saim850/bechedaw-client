"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  Download,
  Star,
  Loader2,
} from "lucide-react";

import { OrderDetails } from "./types";

interface OrderActionsProps {
  order: OrderDetails;
}

export function OrderActions({ order }: OrderActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const markAsDelivered = async () => {
    try {
      setLoading(true);

      // Replace with your authenticated API client.
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/orders/${order._id}/delivered`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update order status");
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to update order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-bold text-gray-900">
        Order Actions
      </h2>

      <div className="space-y-3">
        {order.paymentStatus === "paid" && (
          <a
            href={`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${order._id}/receipt`}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Download size={17} />
            Download Receipt
          </a>
        )}

        {order.orderStatus === "shipped" && (
          <button
            onClick={markAsDelivered}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-leaf py-3 text-sm font-semibold text-white hover:bg-leaf/90 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <CheckCircle size={17} />
            )}
            Mark as Delivered
          </button>
        )}

        {order.orderStatus === "delivered" && (
          <button
            onClick={() =>
              router.push(
                `/dashboard/user/reviews?orderId=${order._id}`
              )
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-leaf py-3 text-sm font-semibold text-white hover:bg-leaf/90"
          >
            <Star size={17} />
            Leave a Review
          </button>
        )}
      </div>
    </div>
  );
}