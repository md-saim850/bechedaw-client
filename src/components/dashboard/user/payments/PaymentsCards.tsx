"use client";

import Link from "next/link";
import { ChevronRight, CreditCard, ExternalLink } from "lucide-react";

import { PaymentStatusBadge } from "@/components/payments/PaymentStatusBadge";
import { Button } from "@/components/ui/button";
import type { BuyerPaymentItem } from "@/types/payment";

import {
  formatPaymentAmountLabel,
  formatPaymentDateLabel,
  formatPaymentMethod,
  getDisplayOrderId,
} from "./payment-utils";
import { PaymentProductThumb } from "./PaymentProductThumb";

interface PaymentsCardsProps {
  payments: BuyerPaymentItem[];
  disabled?: boolean;
  onView: (payment: BuyerPaymentItem) => void;
}

export function PaymentsCards({
  payments,
  disabled = false,
  onView,
}: PaymentsCardsProps) {
  return (
    <div className="grid gap-4 p-4 md:hidden">
      {payments.map((payment) => (
        <article
          key={payment.id}
          className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                Transaction ID
              </p>
              <p className="mt-1 break-all font-mono text-xs font-bold text-gray-900">
                {payment.transactionId || "—"}
              </p>
            </div>
            <PaymentStatusBadge status={payment.status} />
          </div>

          <div className="flex items-center gap-3 py-4">
            <PaymentProductThumb
              image={payment.product.image}
              title={payment.product.title}
              className="h-14 w-14 rounded-2xl"
            />
            <div className="min-w-0 flex-1">
              <h2 className="line-clamp-2 text-sm font-semibold text-gray-900">
                {payment.product.title}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Qty: {payment.product.quantity} · Order{" "}
                {getDisplayOrderId(payment)}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-3 text-xs">
            <div>
              <dt className="text-gray-400">Amount</dt>
              <dd className="mt-0.5 font-semibold text-gray-900">
                {formatPaymentAmountLabel(payment.amount, payment.currency)}
              </dd>
            </div>
            <div>
              <dt className="text-gray-400">Payment method</dt>
              <dd className="mt-0.5 font-semibold text-gray-800">
                {formatPaymentMethod(payment.paymentMethod)}
              </dd>
            </div>
            <div>
              <dt className="text-gray-400">Order ID</dt>
              <dd
                title={payment.orderId}
                className="mt-0.5 truncate font-mono font-semibold text-gray-800"
              >
                {payment.orderId || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-gray-400">Payment date</dt>
              <dd className="mt-0.5 font-semibold text-gray-800">
                {formatPaymentDateLabel(payment.paymentDate)}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => onView(payment)}
              disabled={disabled}
              className="w-full rounded-xl border-gray-200 text-xs font-semibold text-gray-700 hover:border-leaf hover:text-leaf"
            >
              <CreditCard size={14} aria-hidden="true" />
              View Payment Details
              <ChevronRight size={14} aria-hidden="true" />
            </Button>
            {payment.orderId ? (
              <Button
                asChild
                variant="ghost"
                className="w-full rounded-xl bg-mint/50 text-xs font-semibold text-leaf hover:bg-mint"
              >
                <Link href={`/dashboard/user/orders/${payment.orderId}`}>
                  View Order
                  <ExternalLink size={14} aria-hidden="true" />
                </Link>
              </Button>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
