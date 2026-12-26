"use client";

import { useState } from "react";
import { CreditCard, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { retryOrderPayment } from "@/lib/payments";

interface RetryPaymentButtonProps {
  orderId?: string;
  className?: string;
  disabled?: boolean;
}

export function RetryPaymentButton({
  orderId,
  className,
  disabled = false,
}: RetryPaymentButtonProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleRetry() {
    if (!orderId) {
      setError("An order reference is required to retry payment.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const result = await retryOrderPayment(orderId);
      if (!result.url) {
        throw new Error("Checkout URL was not returned.");
      }
      window.location.assign(result.url);
    } catch (retryError) {
      setError(
        retryError instanceof Error
          ? retryError.message
          : "Unable to start checkout. Please try again.",
      );
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full space-y-2">
      <Button
        type="button"
        size="lg"
        className={className ?? "w-full bg-leaf text-white hover:bg-leaf/90"}
        disabled={disabled || submitting}
        onClick={handleRetry}
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <CreditCard className="h-4 w-4" aria-hidden="true" />
        )}
        {submitting ? "Preparing checkout..." : "Try payment again"}
      </Button>

      {error ? (
        <p role="alert" className="text-center text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
