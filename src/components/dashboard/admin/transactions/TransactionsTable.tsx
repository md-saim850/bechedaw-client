"use client";

import { CreditCard, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PaymentStatusBadge } from "@/components/dashboard/seller/sales/PaymentStatusBadge";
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
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1180px] text-left">
        <caption className="sr-only">
          All payment transactions with transaction ID, order ID, buyer,
          seller, amount, payment method, payment status, transaction date and
          actions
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
              Buyer
            </th>
            <th scope="col" className="px-4 py-3">
              Seller
            </th>
            <th scope="col" className="px-4 py-3">
              Amount
            </th>
            <th scope="col" className="px-4 py-3">
              Method
            </th>
            <th scope="col" className="px-4 py-3">
              Status
            </th>
            <th scope="col" className="px-4 py-3">
              Date
            </th>
            <th scope="col" className="rounded-r-xl px-4 py-3 text-right">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((transaction) => {
            const orderDisplayId = getDisplayTransactionOrderId(transaction);
            const sellerName =
              transaction.seller.businessName || transaction.seller.name;

            return (
              <tr
                key={transaction._id}
                className="border-b border-gray-100 last:border-0 hover:bg-gray-50/70"
              >
                <td className="px-4 py-4">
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
                      <p className="mt-0.5 text-[11px] text-gray-500">
                        Payment record
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="min-w-0">
                    <p
                      title={transaction.orderId ?? undefined}
                      className="max-w-36 truncate font-mono text-xs font-semibold text-gray-800"
                    >
                      {orderDisplayId}
                    </p>
                    <p
                      title={transaction.productTitle}
                      className="mt-0.5 max-w-48 truncate text-xs text-gray-500"
                    >
                      {transaction.productTitle}
                    </p>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="min-w-0">
                    <p className="max-w-40 truncate text-sm font-medium text-gray-800">
                      {transaction.buyer.name}
                    </p>
                    <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
                      {transaction.buyer.email || "No email provided"}
                    </p>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="min-w-0">
                    <p className="max-w-40 truncate text-sm font-medium text-gray-800">
                      {sellerName}
                    </p>
                    <p className="mt-0.5 max-w-48 truncate text-xs text-gray-500">
                      {transaction.seller.email || transaction.seller.name}
                    </p>
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <p className="text-sm font-semibold text-gray-900">
                    {formatBDT(transaction.amount)}
                  </p>
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
                    {formatPaymentMethod(transaction.paymentMethod)}
                  </span>
                </td>

                <td className="px-4 py-4">
                  <PaymentStatusBadge status={transaction.paymentStatus} />
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                  {formatTransactionDateTime(transaction.transactionDate)}
                </td>

                <td className="px-4 py-4 text-right">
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
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
