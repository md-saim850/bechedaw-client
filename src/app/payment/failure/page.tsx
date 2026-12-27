import { Suspense } from "react";
import type { Metadata } from "next";
import { Loader2 } from "lucide-react";

import { PaymentResultCard } from "@/components/payments/PaymentResultCard";
import { PaymentSuccessContent } from "@/components/payments/PaymentSuccessContent";

export const metadata: Metadata = {
  title: "Payment Failed | Bechedaw",
  description: "Check the latest status of your Bechedaw payment.",
};

function PaymentFailureFallback() {
  return (
    <PaymentResultCard
      tone="pending"
      icon={<Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />}
      title="Checking payment status"
      description="Loading the latest confirmed payment status from Bechedaw's server."
    />
  );
}

export default function PaymentFailurePage() {
  return (
    <main className="bg-paper py-12 sm:py-20">
      <div className="container">
        <Suspense fallback={<PaymentFailureFallback />}>
          <PaymentSuccessContent />
        </Suspense>
      </div>
    </main>
  );
}
