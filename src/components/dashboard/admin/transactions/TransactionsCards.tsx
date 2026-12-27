"use client";

import { CreditCard, Eye } from "lucide-react";

import { PaymentStatusBadge } from "@/components/payments/PaymentStatusBadge";
import { Button } from "@/components/ui/button";
import {
  formatBDT,
  formatPaymentMethod,
  formatTransactionDateTime,
  getDisplayTransactionOrderId,
} from "./transaction-utils";
import type { AdminTransaction } from "./types";

interface TransactionsCardsProps {
  transactions: AdminTransaction[];
  disabled?: boolean;
  onView: (transaction: AdminTransaction) => void;
}

export function TransactionsCards({
  transactions,
  disabled = false,
  onView,
}: TransactionsCardsProps) {
  return (
    <div className="grid gap-4 p-4 md:hidden">
      {transactions.map((transaction) => {
        const sellerName =
          transaction.seller.businessName || transaction.seller.name;

        return (
          <article
            key={transaction._id}
            className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                  Transaction ID
                </p>
                <p className="mt-1 break-all font-mono text-xs font-bold text-gray-900">
                  {transaction.transactionId}
                </p>
              </div>
              <PaymentStatusBadge status={transaction.paymentStatus} />
            </div>

            <div className="py-3">
              <p className="line-clamp-1 text-sm font-semibold text-gray-900">
                {transaction.productTitle}
              </p>
              <p className="mt-0.5 font-mono text-xs text-gray-500">
                Order {getDisplayTransactionOrderId(transaction)}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-3 text-xs">
              <div>
                <dt className="text-gray-400">Buyer</dt>
                <dd className="mt-0.5 truncate font-semibold text-gray-800">
                  {transaction.buyer.name}
                </dd>
              </div>
              <div>
                <dt className="text-gray-400">Seller</dt>
                <dd className="mt-0.5 truncate font-semibold text-gray-800">
                  {sellerName}
                </dd>
              </div>
              <div>
                <dt className="text-gray-400">Amount</dt>
                <dd className="mt-0.5 font-semibold text-gray-900">
                  {formatBDT(transaction.amount)}
                </dd>
              </div>
              <div>
                <dt className="text-gray-400">Method</dt>
                <dd className="mt-0.5 font-semibold text-gray-800">
                  {formatPaymentMethod(transaction.paymentMethod)}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-gray-400">Date</dt>
                <dd className="mt-0.5 font-semibold text-gray-800">
                  {formatTransactionDateTime(transaction.transactionDate)}
                </dd>
              </div>
            </dl>

            <Button
              type="button"
              variant="outline"
              onClick={() => onView(transaction)}
              disabled={disabled}
              className="mt-4 w-full rounded-xl border-gray-200 text-xs font-semibold text-gray-700 hover:border-leaf hover:text-leaf"
            >
              <CreditCard size={14} aria-hidden="true" />
              View Payment Details
              <Eye size={14} aria-hidden="true" />
            </Button>
          </article>
        );
      })}
    </div>
  );
}
