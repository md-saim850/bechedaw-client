import type { Metadata } from "next";

import { AdminTransactionsPage } from "@/components/dashboard/admin/transactions/AdminTransactionsPage";

export const metadata: Metadata = {
  title: "Payment Management | Bechedaw Admin",
  description:
    "Monitor all Bechedaw payment transactions, revenue statistics, status filters, and payment details.",
};

export default function AdminPaymentsRoute() {
  return <AdminTransactionsPage />;
}
