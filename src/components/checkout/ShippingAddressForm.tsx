"use client";

import type { UseFormRegisterReturn } from "react-hook-form";
import { MapPin, Truck } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ShippingAddressFormProps {
  registration: UseFormRegisterReturn<"shippingAddress">;
  error?: string;
  disabled?: boolean;
}

export function ShippingAddressForm({
  registration,
  error,
  disabled = false,
}: ShippingAddressFormProps) {
  return (
    <Card className="rounded-2xl border-gray-100 bg-white shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-base font-bold text-ink">
          <MapPin className="h-5 w-5 text-leaf" aria-hidden="true" />
          Shipping details
        </CardTitle>
        <CardDescription className="text-sm text-gray-500">
          Confirm or update the delivery address for this order before paying.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        <Label
          htmlFor="shippingAddress"
          className="font-semibold text-gray-700"
        >
          Shipping address <span className="text-red-500">*</span>
        </Label>

        <Textarea
          id="shippingAddress"
          rows={4}
          maxLength={500}
          autoComplete="street-address"
          placeholder="House / road, area, city, postal code"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? "shippingAddress-error" : "shippingAddress-help"
          }
          className="min-h-[110px] rounded-xl border-gray-200 bg-white text-sm focus-visible:border-leaf focus-visible:ring-leaf"
          {...registration}
        />

        {error ? (
          <p
            id="shippingAddress-error"
            role="alert"
            className="text-xs font-medium text-red-600"
          >
            {error}
          </p>
        ) : (
          <p id="shippingAddress-help" className="text-xs text-gray-400">
            Enter the full delivery address, including area, city, and postal
            code if available.
          </p>
        )}

        <div className="flex items-start gap-2 rounded-xl bg-mint/50 px-3 py-2.5 text-xs leading-relaxed text-leaf">
          <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            The seller uses this address to ship your item after payment is
            confirmed.
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
