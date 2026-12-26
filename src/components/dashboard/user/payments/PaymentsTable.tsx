"use client";

import { CreditCard, Eye } from "lucide-react";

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

interface PaymentsTableProps {
  payments: BuyerPaymentItem[];
  disabled?: boolean;
  onView: (payment: BuyerPaymentItem) => void;
}

export function PaymentsTable({
  payments,
  disabled = false,
  onView,
}: PaymentsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1120px] text-left">
        <caption className="sr-only">
          Your payment history with transaction ID, order ID, product,
          amount, payment method, payment status, payment date and actions
        </caption>
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <th scope="col" className="rounded-l-xl px-4 py-3">
              Transaction ID
            </th>
            <th scope="col" className="px-4 py-3">
              Order ID
            </th>
            <th scope="col" className="px-4 py-3">
              Product
            </th>
            <th scope="col" className="px-4 py-3">
              Amount
            </th>
            <th scope="col" className="px-4 py-3">
              Payment method
            </th>
            <th scope="col" className="px-4 py-3">
              Payment status
            </th>
            <th scope="col" className="px-4 py-3">
              Payment date
            </th>
            <th scope="col" className="rounded-r-xl px-4 py-3 text-right">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {payments.map((payment) => (
            <tr
              key={payment.id}
              className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
            >
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                    <CreditCard size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p
                      title={payment.transactionId}
                      className="max-w-44 truncate font-mono text-xs font-semibold text-gray-900"
                    >
                      {payment.transactionId || "—"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-500">
                      Payment record
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-4 py-4">
                <p
                  title={payment.orderId || undefined}
                  className="max-w-32 truncate font-mono text-xs font-semibold text-gray-800"
                >
                  {getDisplayOrderId(payment)}
                </p>
              </td>

              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <PaymentProductThumb
                    image={payment.product.image}
                    title={payment.product.title}
                  />
                  <div className="min-w-0">
                    <p
                      title={payment.product.title}
                      className="max-w-48 truncate text-sm font-semibold text-gray-800"
                    >
                      {payment.product.title}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Qty: {payment.product.quantity}
                    </p>
                  </div>
                </div>
              </td>

              <td className="whitespace-nowrap px-4 py-4">
                <p className="text-sm font-semibold text-gray-900">
                  {formatPaymentAmountLabel(payment.amount, payment.currency)}
                </p>
              </td>

              <td className="whitespace-nowrap px-4 py-4">
                <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
                  {formatPaymentMethod(payment.paymentMethod)}
                </span>
              </td>

              <td className="px-4 py-4">
                <PaymentStatusBadge status={payment.status} />
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                {formatPaymentDateLabel(payment.paymentDate)}
              </td>

              <td className="px-4 py-4 text-right">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onView(payment)}
                  disabled={disabled}
                  className="rounded-lg border-gray-200 text-xs font-semibold text-gray-600 hover:border-leaf hover:text-leaf"
                >
                  <Eye size={14} aria-hidden="true" />
                  View details
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
