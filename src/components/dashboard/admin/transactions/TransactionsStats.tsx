import {
  CheckCircle2,
  Clock,
  CreditCard,
  RotateCcw,
  Wallet,
  XCircle,
} from "lucide-react";

import { PaymentStatCard } from "@/components/payments/PaymentStatCard";
import { formatBDT } from "./transaction-utils";
import type { AdminTransactionStats } from "./types";

interface TransactionsStatsProps {
  stats: AdminTransactionStats;
}

function formatCount(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0;
  return safeValue.toLocaleString("en-BD");
}

export function TransactionsStats({ stats }: TransactionsStatsProps) {
  return (
    <section
      aria-label="Payment statistics"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6"
    >
      <PaymentStatCard
        title="Total Payments"
        value={formatCount(stats.totalTransactions)}
        description="All records matching filters"
        icon={CreditCard}
      />
      <PaymentStatCard
        title="Successful Payments"
        value={formatCount(stats.paidTransactions)}
        description="Completed paid transactions"
        icon={CheckCircle2}
        tone="green"
      />
      <PaymentStatCard
        title="Pending Payments"
        value={formatCount(stats.pendingTransactions)}
        description="Awaiting payment confirmation"
        icon={Clock}
        tone="amber"
      />
      <PaymentStatCard
        title="Failed Payments"
        value={formatCount(stats.failedTransactions)}
        description="Declined or errored payments"
        icon={XCircle}
        tone="red"
      />
      <PaymentStatCard
        title="Refunded Payments"
        value={formatCount(stats.refundedTransactions)}
        description="Payments returned to buyers"
        icon={RotateCcw}
        tone="slate"
      />
      <PaymentStatCard
        title="Total Revenue"
        value={formatBDT(stats.collectedRevenue)}
        description="From successful payments"
        icon={Wallet}
        tone="green"
      />
    </section>
  );
}

export function TransactionsStatsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading payment statistics"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6"
    >
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
        >
          <div className="h-11 w-11 animate-pulse rounded-xl bg-gray-100" />
          <div className="mt-4 h-4 w-28 animate-pulse rounded bg-gray-100" />
          <div className="mt-2 h-7 w-24 animate-pulse rounded bg-gray-100" />
          <div className="mt-2.5 h-3 w-36 animate-pulse rounded bg-gray-100" />
        </div>
      ))}
    </div>
  );
}
