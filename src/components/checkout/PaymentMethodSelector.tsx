"use client";

import { CreditCard, ShieldCheck } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type CheckoutPaymentMethod = "stripe";

interface PaymentMethodSelectorProps {
  value: CheckoutPaymentMethod;
  onChange?: (value: CheckoutPaymentMethod) => void;
  disabled?: boolean;
}

export function PaymentMethodSelector({
  value,
  onChange,
  disabled = false,
}: PaymentMethodSelectorProps) {
  const selected = value === "stripe";

  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-bold text-ink">
          <CreditCard className="h-5 w-5 text-leaf" aria-hidden="true" />
          Payment method
        </CardTitle>
        <CardDescription className="text-sm text-gray-500">
          Choose how you want to complete this purchase.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        <div role="radiogroup" aria-label="Payment method">
          <label
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition",
              selected
                ? "border-leaf bg-mint/50 ring-1 ring-leaf/30"
                : "border-gray-200 bg-white hover:border-leaf/40",
              disabled && "cursor-not-allowed opacity-60",
            )}
          >
            <input
              type="radio"
              name="paymentMethod"
              value="stripe"
              checked={selected}
              onChange={() => onChange?.("stripe")}
              disabled={disabled}
              className="mt-1 h-4 w-4 accent-[#15803d]"
            />

            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-gray-900">
                Stripe Checkout
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-leaf ring-1 ring-leaf/20">
                  Secure
                </span>
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-gray-500">
                Pay with a debit or credit card through Stripe&apos;s hosted
                checkout page.
              </span>
            </span>
          </label>
        </div>

        <p className="flex items-start gap-2 rounded-xl bg-gray-50 px-3 py-2.5 text-xs leading-relaxed text-gray-500">
          <ShieldCheck
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf"
            aria-hidden="true"
          />
          Bechedaw never receives or stores your full card details. Payment
          confirmation is verified by the server before an order is marked as
          paid.
        </p>
      </CardContent>
    </Card>
  );
}
