"use client";

import { CreditCard, Eye } from "lucide-react";

import {
  PaymentDataTable,
  type PaymentTableColumn,
} from "@/components/payments/PaymentDataTable";
import { PaymentStatusBadge } from "@/components/payments/PaymentStatusBadge";
import { Button } from "@/components/ui/button";
import {
  formatBDT,
  formatPaymentMethod,
  formatTransactionDateTime,
  getDisplayTransactionOrderId,
} from "./transaction-utils";
import type { AdminTransaction } from "./types";

interface TransactionsTableProps {
  transactions: AdminTransaction[];
  disabled?: boolean;
  onView: (transaction: AdminTransaction) => void;
}

export function TransactionsTable({
  transactions,
  disabled = false,
  onView,
}: TransactionsTableProps) {
  const columns: PaymentTableColumn<AdminTransaction>[] = [
    {
      key: "transactionId",
      header: "Transaction ID",
      render: (transaction) => (
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
            <CreditCard size={18} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p
              title={transaction.transactionId}
              className="max-w-44 truncate font-mono text-xs font-semibold text-gray-900"
            >
              {transaction.transactionId}
            </p>
            <p className="mt-0.5 text-[11px] text-gray-500">Payment record</p>
          </div>
        </div>
      ),
    },
    {
      key: "orderId",
      header: "Order ID",
      render: (transaction) => (
        <div className="min-w-0">
          <p
            title={transaction.orderId ?? undefined}
            className="max-w-36 truncate font-mono text-xs font-semibold text-gray-800"
          >
            {getDisplayTransactionOrderId(transaction)}
          </p>
          <p
            title={transaction.productTitle}
            className="mt-0.5 max-w-48 truncate text-xs text-gray-500"
          >
            {transaction.productTitle}
          </p>
        </div>
      ),
    },
    {
      key: "buyer",
      header: "Buyer",
      render: (transaction) => (
        <div className="min-w-0">
          <p className="max-w-40 truncate text-sm font-medium text-gray-800">
            {transaction.buyer.name}
          </p>
          <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
            {transaction.buyer.email || "No email provided"}
          </p>
        </div>
      ),
    },
    {
      key: "seller",
      header: "Seller",
      render: (transaction) => (
        <div className="min-w-0">
          <p className="max-w-40 truncate text-sm font-medium text-gray-800">
            {transaction.seller.businessName || transaction.seller.name}
          </p>
          <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
            {transaction.seller.email || transaction.seller.name}
          </p>
        </div>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      cellClassName: "whitespace-nowrap",
      render: (transaction) => (
        <p className="text-sm font-semibold text-gray-900">
          {formatBDT(transaction.amount)}
        </p>
      ),
    },
    {
      key: "method",
      header: "Method",
      cellClassName: "whitespace-nowrap",
      render: (transaction) => (
        <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
          {formatPaymentMethod(transaction.paymentMethod)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (transaction) => (
        <PaymentStatusBadge status={transaction.paymentStatus} />
      ),
    },
    {
      key: "date",
      header: "Date",
      cellClassName: "whitespace-nowrap text-sm text-gray-600",
      render: (transaction) =>
        formatTransactionDateTime(transaction.transactionDate),
    },
    {
      key: "actions",
      header: "Actions",
      headerClassName: "text-right",
      cellClassName: "text-right",
      render: (transaction) => (
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => onView(transaction)}
          disabled={disabled}
          title="View transaction details"
          aria-label={`View transaction ${transaction.transactionId}`}
          className="h-8 w-8 rounded-lg border-gray-200 text-gray-600 hover:border-leaf hover:text-leaf"
        >
          <Eye size={14} />
        </Button>
      ),
    },
  ];

  return (
    <PaymentDataTable
      data={transactions}
      columns={columns}
      getRowKey={(transaction) => transaction._id}
      minWidthClassName="min-w-[1180px]"
      caption="All payment transactions with transaction ID, order ID, buyer, seller, amount, payment method, payment status, transaction date and actions"
    />
  );
}
