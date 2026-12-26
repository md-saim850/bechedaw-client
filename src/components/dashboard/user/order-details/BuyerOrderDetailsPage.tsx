"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
  MapPin,
  RotateCcw,
  Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getBuyerOrder } from "@/lib/buyer-orders";
import { OrderDetailsHeader } from "./OrderDetailsHeader";
import { OrderProductCard } from "./OrderProductCard";
import { SellerInfoCard } from "./SellerInfoCard";
import { PaymentInfoCard } from "./PaymentInfoCard";
import { OrderTimeline } from "./OrderTimeline";
import { OrderActions } from "./OrderActions";
import type { OrderDetails } from "./types";

interface BuyerOrderDetailsPageProps {
  orderId: string;
}

function OrderDetailsLoading() {
  return (
    <div className="space-y-7" role="status" aria-live="polite">
      <div className="space-y-3">
        <div className="h-4 w-32 animate-pulse rounded-full bg-gray-100" />
        <div className="h-8 w-56 animate-pulse rounded-xl bg-gray-100" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <div className="h-56 animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />
          <div className="h-72 animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />
        </div>
        <div className="space-y-6">
          <div className="h-64 animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />
          <div className="h-48 animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
        <Loader2 size={16} className="animate-spin text-leaf" />
        Loading order details...
      </div>
    </div>
  );
}

function formatDateTime(value: string | null): string {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Not available" : date.toLocaleString();
}

export function BuyerOrderDetailsPage({
  orderId,
}: BuyerOrderDetailsPageProps) {
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setOrder(null);

    getBuyerOrder(orderId)
      .then((result) => {
        if (!active) return;
        setOrder(result);
      })
      .catch((loadError) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load this order.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [orderId, reloadKey]);

  const handleRetry = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  if (loading) return <OrderDetailsLoading />;

  if (error || !order) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <AlertCircle size={26} aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-xl font-black text-ink">
          Unable to load order
        </h1>
        <p role="alert" className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          {error || "This order could not be found."}
        </p>

        <div className="mt-6 flex flex-col-reverse justify-center gap-3 sm:flex-row">
          <Button
            asChild
            variant="outline"
            className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
          >
            <Link href="/dashboard/user/orders">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to My Orders
            </Link>
          </Button>

          <Button
            type="button"
            onClick={handleRetry}
            className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const hasShipmentInfo = Boolean(
    order.carrier ||
      order.trackingNumber ||
      order.shippedAt ||
      order.deliveredAt,
  );

  return (
    <div className="space-y-7">
      <OrderDetailsHeader order={order} />

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 xl:col-span-2">
          <OrderProductCard order={order} />

          <OrderTimeline timeline={order.timeline} />

          {/* Shipping Address & Delivery */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <MapPin size={19} className="text-leaf" aria-hidden="true" />
              <h2 className="font-bold text-gray-900">Shipping & Delivery</h2>
            </div>

            <p className="whitespace-pre-line break-words rounded-xl border border-gray-100 bg-gray-50/70 p-4 text-sm leading-relaxed text-gray-700">
              {order.shippingAddress}
            </p>

            {hasShipmentInfo ? (
              <dl className="mt-4 space-y-3 border-t border-gray-100 pt-4 text-sm">
                {order.carrier ? (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Carrier
                    </dt>
                    <dd className="text-right font-medium text-gray-800">
                      {order.carrier}
                    </dd>
                  </div>
                ) : null}

                {order.trackingNumber ? (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Tracking Number
                    </dt>
                    <dd className="break-all text-right font-mono text-xs font-semibold text-gray-800">
                      {order.trackingNumber}
                    </dd>
                  </div>
                ) : null}

                {order.shippedAt ? (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Shipped At
                    </dt>
                    <dd className="text-right font-medium text-gray-800">
                      {formatDateTime(order.shippedAt)}
                    </dd>
                  </div>
                ) : null}

                {order.deliveredAt ? (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Delivered At
                    </dt>
                    <dd className="text-right font-medium text-gray-800">
                      {formatDateTime(order.deliveredAt)}
                    </dd>
                  </div>
                ) : null}
              </dl>
            ) : (
              <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                <Truck size={14} aria-hidden="true" />
                Shipment and tracking details will appear here after the seller
                marks the order as shipped.
              </p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <PaymentInfoCard order={order} />

          <SellerInfoCard seller={order.seller} />

          <OrderActions order={order} onUpdated={setOrder} />
        </div>
      </div>
    </div>
  );
}
