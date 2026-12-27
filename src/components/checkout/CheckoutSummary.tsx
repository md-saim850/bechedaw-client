"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CHECKOUT_ADDRESS_PLACEHOLDER } from "@/lib/checkout";
import { formatPaymentAmount } from "@/lib/payments";
import type { CheckoutOrderSummary } from "@/types/checkout";

import { PaymentButton } from "./PaymentButton";

interface CheckoutSummaryProps {
  order: CheckoutOrderSummary;
  isSubmitting: boolean;
  serverError: string;
  paymentMethodLabel?: string;
}

export function CheckoutSummary({
  order,
  isSubmitting,
  serverError,
  paymentMethodLabel = "Stripe Checkout",
}: CheckoutSummaryProps) {
  const productPrice = formatPaymentAmount(
    order.product.price,
    order.currency,
  );
  const orderTotal = formatPaymentAmount(order.amount, order.currency);
  const hasShippingAddress = Boolean(
    order.shippingAddress &&
      order.shippingAddress !== CHECKOUT_ADDRESS_PLACEHOLDER,
  );

  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-soft">
      <CardHeader className="pb-4">
        <CardTitle className="text-base font-bold text-ink">
          Order summary
        </CardTitle>
        <CardDescription className="text-sm text-gray-500">
          The final charge is verified by Bechedaw&apos;s server before Stripe
          Checkout is created.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <dl className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-gray-500">Product price</dt>
            <dd className="font-semibold text-gray-800">
              {productPrice ?? "Unavailable"}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-gray-500">Quantity</dt>
            <dd className="font-semibold text-gray-800">
              {order.product.quantity}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-gray-500">Payment method</dt>
            <dd className="font-semibold text-gray-800">
              {paymentMethodLabel}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-gray-500">Shipping information</dt>
            <dd className="text-right font-semibold text-gray-800">
              {hasShippingAddress
                ? "Address on file — confirm below"
                : "Required before payment"}
            </dd>
          </div>

          <Separator className="my-3" />

          <div className="flex items-center justify-between gap-4 text-base font-black">
            <dt className="text-ink">Total amount</dt>
            <dd className="text-leaf">{orderTotal ?? "Unavailable"}</dd>
          </div>
        </dl>

        <div className="flex items-start gap-2.5 rounded-2xl bg-mint/60 p-3.5 text-xs leading-relaxed text-leaf">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>
            Payment is processed securely through Stripe. Bechedaw never
            trusts a payment amount sent by the browser.
          </span>
        </div>

        {serverError ? (
          <p
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {serverError}
          </p>
        ) : null}

        {order.canPay ? (
          <PaymentButton
            type="submit"
            loading={isSubmitting}
            loadingLabel="Redirecting to Stripe..."
          />
        ) : (
          <>
            <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              {order.unavailableReason ??
                "This order is not available for payment."}
            </p>
            <Link
              href={`/dashboard/user/orders/${order.orderId}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-gray-900"
            >
              View order details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        )}

        <p className="text-center text-xs text-gray-400">
          You will be redirected to Stripe Checkout to complete payment.
        </p>
      </CardContent>
    </Card>
  );
}
