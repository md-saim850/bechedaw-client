"use client";

import Link from "next/link";
import { CreditCard, ExternalLink, Eye } from "lucide-react";

import {
  PaymentDataTable,
  type PaymentTableColumn,
} from "@/components/payments/PaymentDataTable";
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
  const columns: PaymentTableColumn<BuyerPaymentItem>[] = [
    {
      key: "transactionId",
      header: "Transaction ID",
      render: (payment) => (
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
            <p className="mt-0.5 text-[11px] text-gray-500">Payment record</p>
          </div>
        </div>
      ),
    },
    {
      key: "orderId",
      header: "Order ID",
      render: (payment) => (
        <p
          title={payment.orderId || undefined}
          className="max-w-32 truncate font-mono text-xs font-semibold text-gray-800"
        >
          {getDisplayOrderId(payment)}
        </p>
      ),
    },
    {
      key: "product",
      header: "Product",
      render: (payment) => (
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
      ),
    },
    {
      key: "amount",
      header: "Amount",
      cellClassName: "whitespace-nowrap",
      render: (payment) => (
        <p className="text-sm font-semibold text-gray-900">
          {formatPaymentAmountLabel(payment.amount, payment.currency)}
        </p>
      ),
    },
    {
      key: "paymentMethod",
      header: "Payment method",
      cellClassName: "whitespace-nowrap",
      render: (payment) => (
        <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
          {formatPaymentMethod(payment.paymentMethod)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Payment status",
      render: (payment) => <PaymentStatusBadge status={payment.status} />,
    },
    {
      key: "paymentDate",
      header: "Payment date",
      cellClassName: "whitespace-nowrap text-sm text-gray-600",
      render: (payment) => formatPaymentDateLabel(payment.paymentDate),
    },
    {
      key: "actions",
      header: "Actions",
      headerClassName: "text-right",
      cellClassName: "text-right whitespace-nowrap",
      render: (payment) => (
        <div className="inline-flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onView(payment)}
            disabled={disabled}
            className="rounded-lg border-gray-200 text-xs font-semibold text-gray-600 hover:border-leaf hover:text-leaf"
          >
            <Eye size={14} aria-hidden="true" />
            View Payment Details
          </Button>
          {payment.orderId ? (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-lg text-xs font-semibold text-leaf hover:bg-mint hover:text-leaf"
            >
              <Link href={`/dashboard/user/orders/${payment.orderId}`}>
                View Order
                <ExternalLink size={13} aria-hidden="true" />
              </Link>
            </Button>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <PaymentDataTable
      data={payments}
      columns={columns}
      getRowKey={(payment) => payment.id}
      minWidthClassName="min-w-[1180px]"
      caption="Your payment history with transaction ID, order ID, product, amount, payment method, payment status, payment date and actions"
    />
  );
}
