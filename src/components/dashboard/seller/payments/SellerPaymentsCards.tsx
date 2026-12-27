"use client";

import Link from "next/link";
import { ExternalLink, Package } from "lucide-react";

import { PaymentStatusBadge } from "@/components/payments/PaymentStatusBadge";
import { Button } from "@/components/ui/button";

import {
  formatSellerPaymentAmount,
  formatSellerPaymentDate,
  getDisplaySellerOrderId,
} from "./seller-payment-utils";
import type { SellerPayment } from "./types";

interface SellerPaymentsCardsProps {
  payments: SellerPayment[];
}

export function SellerPaymentsCards({ payments }: SellerPaymentsCardsProps) {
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
            <PaymentStatusBadge status={payment.paymentStatus} />
          </div>

          <div className="flex items-center gap-3 py-3.5">
            {payment.productImage ? (
              <img
                src={payment.productImage}
                alt={payment.productTitle}
                className="h-12 w-12 shrink-0 rounded-xl border border-gray-100 object-cover"
              />
            ) : (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                <Package size={18} aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <h2 className="line-clamp-2 text-sm font-semibold text-gray-900">
                {payment.productTitle}
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">
                Order {getDisplaySellerOrderId(payment)}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-3 text-xs">
            <div>
              <dt className="text-gray-400">Buyer</dt>
              <dd className="mt-0.5 truncate font-semibold text-gray-800">
                {payment.buyer.name}
              </dd>
            </div>
            <div>
              <dt className="text-gray-400">Amount</dt>
              <dd className="mt-0.5 font-semibold text-gray-900">
                {formatSellerPaymentAmount(payment.amount, payment.currency)}
              </dd>
            </div>
            <div>
              <dt className="text-gray-400">Order ID</dt>
              <dd className="mt-0.5 truncate font-mono font-semibold text-gray-800">
                {getDisplaySellerOrderId(payment)}
              </dd>
            </div>
            <div>
              <dt className="text-gray-400">Payment date</dt>
              <dd className="mt-0.5 font-semibold text-gray-800">
                {formatSellerPaymentDate(
                  payment.paymentDate ?? payment.createdAt,
                )}
              </dd>
            </div>
          </dl>

          {payment.orderId ? (
            <Button
              asChild
              variant="outline"
              className="mt-4 w-full rounded-xl border-gray-200 text-xs font-semibold text-gray-700 hover:border-leaf hover:text-leaf"
            >
              <Link href={`/dashboard/seller/sales/${payment.orderId}`}>
                View Order
                <ExternalLink size={14} aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </article>
      ))}
    </div>
  );
}
