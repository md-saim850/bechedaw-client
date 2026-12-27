"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  ImageOff,
  Loader2,
  MapPin,
  RefreshCw,
  ShoppingBag,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getCheckoutOrder } from "@/lib/checkout";
import { formatPaymentAmount } from "@/lib/payments";
import type { CheckoutOrderSummary } from "@/types/checkout";

import { PaymentDetailRow, PaymentResultCard } from "./PaymentResultCard";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import { RetryPaymentButton } from "./RetryPaymentButton";

function isAbortError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === "AbortError" ||
      error.message === "The operation was aborted.")
  );
}

export function PaymentCancelContent() {
  const searchParams = useSearchParams();

  const orderId = (
    searchParams.get("order_id") ??
    searchParams.get("orderId") ??
    ""
  ).trim();

  const [order, setOrder] = useState<CheckoutOrderSummary | null>(null);
  const [loading, setLoading] = useState(Boolean(orderId));
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);

    if (!orderId) {
      setOrder(null);
      setLoading(false);
      setError("");
      return;
    }

    let active = true;
    const controller = new AbortController();

    setLoading(true);
    setError("");
    setOrder(null);

    getCheckoutOrder(orderId, controller.signal)
      .then((result) => {
        if (!active) return;
        setOrder(result);
      })
      .catch((loadError) => {
        if (!active || isAbortError(loadError)) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load this order for payment.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [orderId, reloadKey]);

  const ordersLink = "/dashboard/user/orders";
  const orderLink = order
    ? `/dashboard/user/orders/${order.orderId}`
    : orderId
      ? `/dashboard/user/orders/${orderId}`
      : ordersLink;

  const continueShoppingButton = (
    <Button
      asChild
      variant="ghost"
      size="lg"
      className="w-full text-gray-500 hover:bg-gray-100 hover:text-leaf"
    >
      <Link href="/browse">
        <ShoppingBag aria-hidden="true" />
        Continue Shopping
      </Link>
    </Button>
  );

  if (!orderId) {
    return (
      <PaymentResultCard
        tone="neutral"
        icon={<XCircle className="h-8 w-8" aria-hidden="true" />}
        title="Payment cancelled"
        description="Your Stripe checkout was cancelled before payment was completed. No payment was taken for this checkout."
        footer={
          <>
            <Button
              asChild
              size="lg"
              className="w-full bg-leaf text-white hover:bg-leaf/90"
            >
              <Link href={ordersLink}>
                View my orders
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            {continueShoppingButton}
          </>
        }
      >
        <p className="rounded-2xl bg-gray-50 px-4 py-3 text-center text-sm text-gray-500">
          The order reference was not included in this return link. Open your
          orders to find the order and check its payment status.
        </p>
      </PaymentResultCard>
    );
  }

  if (loading) {
    return (
      <PaymentResultCard
        tone="pending"
        icon={<Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />}
        title="Payment cancelled"
        description="Loading your order information and checking whether payment can be retried."
      >
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-center gap-2 rounded-2xl bg-gray-50 px-4 py-3 text-sm text-gray-500"
        >
          <Loader2
            className="h-4 w-4 animate-spin text-leaf"
            aria-hidden="true"
          />
          Checking order details...
        </div>
      </PaymentResultCard>
    );
  }

  if (error && !order) {
    return (
      <PaymentResultCard
        tone="error"
        icon={<AlertCircle className="h-8 w-8" aria-hidden="true" />}
        title="Payment cancelled"
        description="Your Stripe checkout was cancelled before payment was completed, but we could not load the order details."
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              onClick={() => setReloadKey((key) => key + 1)}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try again
            </Button>
            <Button
              asChild
              size="lg"
              className="w-full bg-leaf text-white hover:bg-leaf/90"
            >
              <Link href={orderLink}>
                Return to Order
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            {continueShoppingButton}
          </>
        }
      >
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
        <dl className="mt-3 space-y-2">
          <PaymentDetailRow label="Order ID" mono>
            {orderId}
          </PaymentDetailRow>
        </dl>
      </PaymentResultCard>
    );
  }

  if (!order) return null;

  const amountLabel = formatPaymentAmount(order.amount, order.currency);
  const canRetry = order.canPay;
  const image =
    order.product.image && !imageFailed ? order.product.image : null;

  return (
    <PaymentResultCard
      tone="neutral"
      icon={<XCircle className="h-8 w-8" aria-hidden="true" />}
      title="Payment cancelled"
      badge={
        <PaymentStatusBadge
          status={order.paymentStatus}
          label={canRetry ? "Awaiting payment" : undefined}
        />
      }
      description="Your Stripe checkout was cancelled before payment was completed. No payment was taken, and you can retry payment if this order is still eligible."
      footer={
        <>
          <RetryPaymentButton
            orderId={order.orderId}
            disabled={!canRetry}
          />
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          >
            <Link href={orderLink}>
              Return to Order
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          {continueShoppingButton}
        </>
      }
    >
      <div className="space-y-4">
        {!canRetry ? (
          <p
            role="alert"
            className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
          >
            {order.unavailableReason ??
              "This order is no longer eligible for payment, so retry is unavailable."}
          </p>
        ) : null}

        <div className="flex flex-col gap-3 rounded-2xl bg-gray-50/80 p-3 sm:flex-row sm:items-center">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-mint">
            {image ? (
              <Image
                src={image}
                alt={order.product.title}
                fill
                sizes="80px"
                className="object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-gray-400">
                <ImageOff className="h-6 w-6" aria-hidden="true" />
                <span className="text-[10px] font-medium">No image</span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
              Order item
            </p>
            <p className="mt-0.5 line-clamp-2 text-sm font-bold text-gray-900">
              {order.product.title}
            </p>
            {order.product.location ? (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Ships from {order.product.location}
              </p>
            ) : null}
          </div>
        </div>

        <dl className="space-y-2">
          <PaymentDetailRow label="Order ID" mono>
            {order.orderId}
          </PaymentDetailRow>
          {order.orderNumber ? (
            <PaymentDetailRow label="Order number">
              {order.orderNumber}
            </PaymentDetailRow>
          ) : null}
          <PaymentDetailRow label="Total amount">
            {amountLabel ?? "Unavailable"}
          </PaymentDetailRow>
          <PaymentDetailRow label="Payment status">
            <PaymentStatusBadge status={order.paymentStatus} />
          </PaymentDetailRow>
          <PaymentDetailRow label="Order status">
            <span className="capitalize">{order.orderStatus}</span>
          </PaymentDetailRow>
        </dl>
      </div>
    </PaymentResultCard>
  );
}
