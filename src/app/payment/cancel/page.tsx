import { Suspense } from "react";
import type { Metadata } from "next";
import { XCircle } from "lucide-react";

import { PaymentCancelContent } from "@/components/payments/PaymentCancelContent";
import { PaymentResultCard } from "@/components/payments/PaymentResultCard";

export const metadata: Metadata = {
  title: "Payment Cancelled | Bechedaw",
  description: "Your Bechedaw Stripe checkout was cancelled.",
};

function PaymentCancelFallback() {
  return (
    <PaymentResultCard
      tone="neutral"
      icon={<XCircle className="h-8 w-8" aria-hidden="true" />}
      title="Payment cancelled"
      description="Loading your order information and cancellation details."
    />
  );
}

export default function PaymentCancelPage() {
  return (
    <main className="bg-paper py-12 sm:py-20">
      <div className="container">
        <Suspense fallback={<PaymentCancelFallback />}>
          <PaymentCancelContent />
        </Suspense>
      </div>
    </main>
  );
}
