import type { Metadata } from "next";

import { BuyerPaymentsPage } from "@/components/dashboard/user/payments/BuyerPaymentsPage";

export const metadata: Metadata = {
  title: "Payment History | Bechedaw",
  description:
    "Review your Bechedaw payment transactions, payment statuses and transaction details.",
};

export default function UserPaymentsPage() {
  return <BuyerPaymentsPage />;
}
