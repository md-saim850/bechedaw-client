import { Suspense } from "react";
import type { Metadata } from "next";
import { Loader2 } from "lucide-react";

import { PaymentResultCard } from "@/components/payments/PaymentResultCard";
import { PaymentSuccessContent } from "@/components/payments/PaymentSuccessContent";

export const metadata: Metadata = {
  title: "Payment Success | Bechedaw",
  description: "Verify your Bechedaw payment status.",
};

function PaymentSuccessFallback() {
  return (
    <PaymentResultCard
      tone="pending"
      icon={<Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />}
      title="Verifying your payment"
      description="Loading the latest confirmed payment status from Bechedaw's server."
    />
  );
}

export default function PaymentSuccessPage() {
  return (
    <main className="bg-paper py-12 sm:py-20">
      <div className="container">
        <Suspense fallback={<PaymentSuccessFallback />}>
          <PaymentSuccessContent />
        </Suspense>
      </div>
    </main>
  );
}
