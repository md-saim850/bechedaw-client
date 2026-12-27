import type { Metadata } from "next";

import { SellerPaymentsPage } from "@/components/dashboard/seller/payments/SellerPaymentsPage";

export const metadata: Metadata = {
  title: "Seller Payment History | Bechedaw",
  description:
    "View payments associated with your Bechedaw seller orders, buyers, and payment statuses.",
};

export default function SellerPaymentsRoute() {
  return <SellerPaymentsPage />;
}
