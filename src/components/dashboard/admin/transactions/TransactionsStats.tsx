import {
  CheckCircle2,
  CreditCard,
  RotateCcw,
  Wallet,
} from "lucide-react";

import { AdminStatCard } from "../AdminStatCard";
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
      aria-label="Transaction revenue statistics"
      className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
    >
      <AdminStatCard
        title="Collected Revenue"
        value={formatBDT(stats.collectedRevenue)}
        description="Successfully paid transactions only"
        icon={Wallet}
        tone="green"
      />
      <AdminStatCard
        title="Paid Transactions"
        value={formatCount(stats.paidTransactions)}
        description="Successful payments in current view"
        icon={CheckCircle2}
        tone="green"
      />
      <AdminStatCard
        title="Total Transactions"
        value={formatCount(stats.totalTransactions)}
        description="All payment records matching filters"
        icon={CreditCard}
      />
      <AdminStatCard
        title="Refunded Transactions"
        value={formatCount(stats.refundedTransactions)}
        description="Payments returned to buyers"
        icon={RotateCcw}
      />
    </section>
  );
}

export function TransactionsStatsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading transaction statistics"
      className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
    >
      {[0, 1, 2, 3].map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
        >
          <div className="h-12 w-12 animate-pulse rounded-xl bg-gray-100" />
          <div className="mt-5 h-4 w-28 animate-pulse rounded bg-gray-100" />
          <div className="mt-2 h-7 w-24 animate-pulse rounded bg-gray-100" />
          <div className="mt-3 h-3 w-36 animate-pulse rounded bg-gray-100" />
        </div>
      ))}
    </div>
  );
}
