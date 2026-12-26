"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CalendarDays,
  CreditCard,
  ExternalLink,
  Loader2,
  Package,
  ReceiptText,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { PaymentStatusBadge } from "@/components/payments/PaymentStatusBadge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { getBuyerPaymentDetail } from "@/lib/payments";
import type { BuyerPaymentDetail } from "@/types/payment";

import {
  formatPaymentAmountLabel,
  formatPaymentDateLabel,
  formatPaymentMethod,
  getDisplayOrderId,
} from "./payment-utils";
import { PaymentProductThumb } from "./PaymentProductThumb";

interface PaymentDetailsDialogProps {
  paymentId: string | null;
  onClose: () => void;
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </dt>
      <dd className="break-all text-sm font-medium text-gray-800 sm:max-w-[62%] sm:text-right">
        {children}
      </dd>
    </div>
  );
}

function DetailSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof CreditCard;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
        <Icon size={16} className="text-leaf" aria-hidden="true" />
        {title}
      </h3>
      <dl className="mt-4 space-y-3">{children}</dl>
    </section>
  );
}

export function PaymentDetailsDialog({
  paymentId,
  onClose,
}: PaymentDetailsDialogProps) {
  const [detail, setDetail] = useState<BuyerPaymentDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!paymentId) {
      setDetail(null);
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setDetail(null);

    getBuyerPaymentDetail(paymentId, controller.signal)
      .then((result) => {
        if (!active) return;
        setDetail(result);
      })
      .catch((loadError) => {
        if (!active || isAbortError(loadError)) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load transaction details",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [paymentId, reloadKey]);

  const open = Boolean(paymentId);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto p-0 sm:p-0">
        <DialogHeader className="border-b border-gray-100 px-5 py-4 pr-12 sm:px-6">
          <DialogTitle className="flex items-center gap-2 text-lg font-bold text-gray-900">
            <ReceiptText size={19} className="text-leaf" aria-hidden="true" />
            Transaction Details
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-500">
            Complete payment record, linked order and product information.
          </DialogDescription>
        </DialogHeader>

        <div className="px-5 py-5 sm:px-6">
          {loading ? (
            <div
              className="space-y-4"
              role="status"
              aria-label="Loading transaction details"
            >
              <div className="h-36 animate-pulse rounded-2xl bg-gray-100" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-44 animate-pulse rounded-2xl bg-gray-100" />
                <div className="h-44 animate-pulse rounded-2xl bg-gray-100" />
              </div>
              <div className="flex items-center justify-center gap-2 py-2 text-xs font-medium text-gray-500">
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                Loading transaction details...
              </div>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-100 bg-red-50 p-5 text-center"
            >
              <AlertTriangle
                size={26}
                className="mx-auto text-red-500"
                aria-hidden="true"
              />
              <p className="mt-3 font-semibold text-red-700">
                Could not load transaction details
              </p>
              <p className="mt-1 text-sm text-red-600">{error}</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setReloadKey((key) => key + 1)}
                className="mt-4 rounded-xl border-red-200 bg-white text-red-700 hover:bg-red-100"
              >
                <RotateCcw size={15} aria-hidden="true" />
                Try again
              </Button>
            </div>
          ) : detail ? (
            <div className="space-y-4">
              <section
                aria-label="Transaction summary"
                className="rounded-2xl border border-gray-100 bg-gradient-to-br from-mint/50 via-white to-white p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-leaf">
                      Transaction
                    </p>
                    <p className="mt-1 break-all font-mono text-sm font-bold text-gray-900">
                      {detail.transactionId || "—"}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Order {getDisplayOrderId(detail)}
                    </p>
                  </div>
                  <PaymentStatusBadge status={detail.status} />
                </div>

                <Separator className="my-4" />

                <div className="flex items-center gap-3">
                  <PaymentProductThumb
                    image={detail.product.image}
                    title={detail.product.title}
                    className="h-14 w-14 rounded-2xl"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-semibold text-gray-900">
                      {detail.product.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Quantity: {detail.product.quantity}
                    </p>
                  </div>
                  <p className="shrink-0 text-base font-black text-leaf">
                    {formatPaymentAmountLabel(detail.amount, detail.currency)}
                  </p>
                </div>
              </section>

              {detail.failureReason ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  <AlertTriangle
                    size={17}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Payment failure reason</p>
                    <p className="mt-0.5 text-xs leading-relaxed">
                      {detail.failureReason}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <DetailSection title="Payment information" icon={CreditCard}>
                  <DetailRow label="Transaction ID">
                    <span className="font-mono text-xs">
                      {detail.transactionId || "—"}
                    </span>
                  </DetailRow>
                  <DetailRow label="Payment method">
                    {formatPaymentMethod(detail.paymentMethod)}
                  </DetailRow>
                  <DetailRow label="Amount">
                    {formatPaymentAmountLabel(detail.amount, detail.currency)}
                  </DetailRow>
                  <DetailRow label="Payment date">
                    {formatPaymentDateLabel(detail.paymentDate)}
                  </DetailRow>
                  <DetailRow label="Paid at">
                    {formatPaymentDateLabel(detail.paidAt)}
                  </DetailRow>
                  <DetailRow label="Checkout session">
                    <span className="font-mono text-xs">
                      {detail.sessionId || "—"}
                    </span>
                  </DetailRow>
                  <DetailRow label="Payment intent">
                    <span className="font-mono text-xs">
                      {detail.paymentIntentId || "—"}
                    </span>
                  </DetailRow>
                  <DetailRow label="Created at">
                    {formatPaymentDateLabel(detail.createdAt)}
                  </DetailRow>
                </DetailSection>

                <DetailSection title="Order & product" icon={Package}>
                  <DetailRow label="Order ID">
                    <span className="font-mono text-xs">
                      {detail.orderId || "—"}
                    </span>
                  </DetailRow>
                  <DetailRow label="Order number">
                    {detail.orderNumber ? `#${detail.orderNumber}` : "—"}
                  </DetailRow>
                  <DetailRow label="Order status">
                    {detail.orderStatus || "—"}
                  </DetailRow>
                  <DetailRow label="Order payment status">
                    {detail.orderPaymentStatus || "—"}
                  </DetailRow>
                  <DetailRow label="Product">
                    {detail.product.title}
                  </DetailRow>
                  <DetailRow label="Quantity">
                    {detail.product.quantity}
                  </DetailRow>
                  <DetailRow label="Shipping address">
                    {detail.shippingAddress || "Not provided"}
                  </DetailRow>
                </DetailSection>
              </div>

              {detail.refundAmount > 0 ||
              detail.refundStatus ||
              detail.refundedAt ? (
                <DetailSection title="Refund information" icon={ShieldCheck}>
                  <DetailRow label="Refund status">
                    {detail.refundStatus || "—"}
                  </DetailRow>
                  <DetailRow label="Refund amount">
                    {formatPaymentAmountLabel(
                      detail.refundAmount,
                      detail.currency,
                    )}
                  </DetailRow>
                  <DetailRow label="Refund reason">
                    {detail.refundReason || "—"}
                  </DetailRow>
                  <DetailRow label="Refunded at">
                    {formatPaymentDateLabel(detail.refundedAt)}
                  </DetailRow>
                  <DetailRow label="Refund ID">
                    <span className="font-mono text-xs">
                      {detail.refundId || "—"}
                    </span>
                  </DetailRow>
                </DetailSection>
              ) : null}

              <div className="flex flex-col gap-2 rounded-2xl bg-gray-50 px-4 py-3 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={14} aria-hidden="true" />
                  Last updated: {formatPaymentDateLabel(detail.updatedAt)}
                </span>
                {detail.orderId ? (
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="w-fit rounded-lg text-xs font-semibold text-leaf hover:bg-mint"
                  >
                    <Link href={`/dashboard/user/orders/${detail.orderId}`}>
                      View order details
                      <ExternalLink size={13} aria-hidden="true" />
                    </Link>
                  </Button>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
