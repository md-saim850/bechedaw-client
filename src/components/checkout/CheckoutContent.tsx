"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { PaymentStatusBadge } from "@/components/payments/PaymentStatusBadge";
import {
  checkoutFormSchema,
  type CheckoutFormValues,
} from "@/schemas/checkout.schema";
import {
  CHECKOUT_ADDRESS_PLACEHOLDER,
  startOrderCheckout,
} from "@/lib/checkout";
import type { CheckoutOrderSummary } from "@/types/checkout";

import { CheckoutSellerCard } from "./CheckoutSellerCard";
import { CheckoutSummary } from "./CheckoutSummary";
import { OrderProductCard } from "./OrderProductCard";
import {
  PaymentMethodSelector,
  type CheckoutPaymentMethod,
} from "./PaymentMethodSelector";
import { ShippingAddressForm } from "./ShippingAddressForm";

interface CheckoutContentProps {
  order: CheckoutOrderSummary;
}

export function CheckoutContent({ order }: CheckoutContentProps) {
  const [serverError, setServerError] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<CheckoutPaymentMethod>("stripe");
  const paymentLock = useRef(false);
  const savedShippingAddress =
    order.shippingAddress === CHECKOUT_ADDRESS_PLACEHOLDER
      ? ""
      : order.shippingAddress;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      shippingAddress: savedShippingAddress,
    },
  });

  useEffect(() => {
    reset({ shippingAddress: savedShippingAddress });
    setServerError("");
    paymentLock.current = false;
  }, [order.orderId, savedShippingAddress, reset]);

  const onSubmit = async (values: CheckoutFormValues) => {
    if (paymentLock.current) return;

    setServerError("");

    if (!order.canPay) {
      const message =
        order.unavailableReason ?? "This order is not available for payment.";
      setServerError(message);
      toast.error(message);
      return;
    }

    paymentLock.current = true;

    try {
      const result = await startOrderCheckout(
        order.orderId,
        values.shippingAddress,
      );
      window.location.assign(result.url);
    } catch (error) {
      paymentLock.current = false;
      const message =
        error instanceof Error
          ? error.message
          : "Unable to start checkout. Please try again.";
      setServerError(message);
      toast.error(message);
    }
  };

  const orderReference = order.orderNumber
    ? `#${order.orderNumber}`
    : order.orderId;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Link
          href="/dashboard/user/orders"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-leaf"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Orders
        </Link>

        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-leaf">
              Buyer Checkout
            </p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-ink sm:text-3xl">
              Secure Checkout
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Review your order, confirm the shipping address, and choose a
              payment method before continuing to Stripe.
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-gray-400">
              <span>Order {orderReference}</span>
              <span aria-hidden="true">·</span>
              <span className="break-all font-mono">ID: {order.orderId}</span>
            </div>
          </div>

          <PaymentStatusBadge
            status={order.paymentStatus}
            className="self-start sm:self-auto"
          />
        </header>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,1fr)]"
      >
        <div className="space-y-6">
          <OrderProductCard
            product={order.product}
            currency={order.currency}
          />

          <CheckoutSellerCard seller={order.seller} />

          <ShippingAddressForm
            registration={register("shippingAddress")}
            error={errors.shippingAddress?.message}
            disabled={isSubmitting || !order.canPay}
          />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <PaymentMethodSelector
            value={paymentMethod}
            onChange={setPaymentMethod}
            disabled={isSubmitting || !order.canPay}
          />

          <CheckoutSummary
            order={order}
            isSubmitting={isSubmitting}
            serverError={serverError}
            paymentMethodLabel="Stripe Checkout"
          />
        </aside>
      </form>
    </div>
  );
}
