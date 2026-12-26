"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ShoppingBag, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PaymentDetailRow, PaymentResultCard } from "./PaymentResultCard";
import { RetryPaymentButton } from "./RetryPaymentButton";

export function PaymentCancelContent() {
  const searchParams = useSearchParams();

  const orderId = (
    searchParams.get("order_id") ??
    searchParams.get("orderId") ??
    ""
  ).trim();

  const orderLink = orderId
    ? `/dashboard/user/orders/${orderId}`
    : "/dashboard/user/orders";

  return (
    <PaymentResultCard
      tone="neutral"
      icon={<XCircle className="h-8 w-8" aria-hidden="true" />}
      title="Checkout cancelled"
      description="Your Stripe checkout was cancelled before payment was completed. You can retry payment for this order or return to its details to check the latest status."
      footer={
        <>
          {orderId ? (
            <>
              <RetryPaymentButton orderId={orderId} />
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              >
                <Link href={orderLink}>
                  View order details
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </>
          ) : (
            <Button
              asChild
              size="lg"
              className="w-full bg-leaf text-white hover:bg-leaf/90"
            >
              <Link href={orderLink}>
                View my orders
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          )}

          <Button
            asChild
            variant="ghost"
            size="lg"
            className="w-full text-gray-500 hover:bg-gray-100 hover:text-leaf"
          >
            <Link href="/browse">
              <ShoppingBag aria-hidden="true" />
              Browse listings
            </Link>
          </Button>
        </>
      }
    >
      {orderId ? (
        <dl className="space-y-2">
          <PaymentDetailRow label="Order ID" mono>
            {orderId}
          </PaymentDetailRow>
        </dl>
      ) : (
        <p className="rounded-2xl bg-gray-50 px-4 py-3 text-center text-sm text-gray-500">
          The order reference was not included in this return link. Open your
          orders to find the order and retry payment.
        </p>
      )}
    </PaymentResultCard>
  );
}
