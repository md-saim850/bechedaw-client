import type { Metadata } from "next";

import { CheckoutPage } from "@/components/checkout/CheckoutPage";

export const metadata: Metadata = {
  title: "Secure Checkout | Bechedaw",
  description: "Review your order and continue to secure Stripe payment.",
};

interface CheckoutOrderPageProps {
  params: Promise<{ orderId: string }>;
}

export default async function CheckoutOrderPage({
  params,
}: CheckoutOrderPageProps) {
  const { orderId } = await params;

  return (
    <main className="min-h-screen bg-paper py-8 sm:py-12">
      <div className="container">
        <CheckoutPage orderId={orderId} />
      </div>
    </main>
  );
}
