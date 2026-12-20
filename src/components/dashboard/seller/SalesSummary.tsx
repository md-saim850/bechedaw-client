import { CheckCircle2, Clock, TrendingUp, Wallet } from "lucide-react";

import { formatBDT, formatDashboardDate } from "./dashboard-format";
import type { SellerSalesSummary } from "./dashboard-types";

interface SalesSummaryProps {
  sales: SellerSalesSummary;
}

export function SalesSummary({ sales }: SalesSummaryProps) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Sales Summary</h2>
        <p className="mt-1 text-sm text-gray-500">
          Revenue and sales performance across your listings.
        </p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-mint/70 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-leaf shadow-sm">
            <Wallet size={19} />
          </div>
          <p className="mt-3 text-xs font-medium text-gray-500">
            Total Revenue
          </p>
          <p className="mt-1 text-xl font-bold text-gray-900">
            {formatBDT(sales.totalRevenue)}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-leaf">
            <CheckCircle2 size={19} />
          </div>
          <p className="mt-3 text-xs font-medium text-gray-500">
            Completed Sales
          </p>
          <p className="mt-1 text-xl font-bold text-gray-900">
            {sales.completedSales}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Clock size={19} />
          </div>
          <p className="mt-3 text-xs font-medium text-gray-500">
            Pending Payments
          </p>
          <p className="mt-1 text-xl font-bold text-gray-900">
            {sales.pendingPayments}
          </p>
          {sales.pendingPaymentsAmount > 0 && (
            <p className="mt-1 text-xs text-gray-500">
              {formatBDT(sales.pendingPaymentsAmount)} awaiting payment
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-2">
          <TrendingUp size={18} className="text-leaf" />
          <h3 className="font-semibold text-gray-900">
            Recent Sales Activity
          </h3>
        </div>

        {sales.recentActivity.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-8 text-center">
            <p className="text-sm font-medium text-gray-700">
              No sales activity yet
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Completed sales will appear here as buyers purchase your
              listings.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {sales.recentActivity.map((sale) => (
              <div
                key={sale._id}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {sale.productTitle}
                  </p>
                  <p className="mt-1 truncate text-xs text-gray-500">
                    {sale.buyerName} · {formatDashboardDate(sale.createdAt)}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-sm font-bold text-leaf">
                    {formatBDT(sale.amount)}
                  </p>
                  <p className="mt-1 text-xs font-medium capitalize text-gray-400">
                    {sale.orderStatus.replace(/_/g, " ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
