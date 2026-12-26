import Link from "next/link";
import { ArrowUpRight, CreditCard } from "lucide-react";

interface PaymentsHeaderProps {
  total?: number;
}

export function PaymentsHeader({ total }: PaymentsHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2">
          <CreditCard className="text-leaf" size={24} aria-hidden="true" />
          <h1 className="text-2xl font-black tracking-tight text-ink">
            Payment History
          </h1>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-gray-500">
          Review every payment made for your Bechedaw purchases, track payment
          statuses and inspect transaction details.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {typeof total === "number" ? (
          <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm">
            <CreditCard size={17} className="text-leaf" aria-hidden="true" />
            {total.toLocaleString("en-BD")}{" "}
            {total === 1 ? "payment" : "payments"}
          </span>
        ) : null}

        <Link
          href="/dashboard/user/orders"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-leaf hover:text-leaf"
        >
          My Orders
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
