import type { UseFormRegisterReturn } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ListingPriceInputProps {
  registration: UseFormRegisterReturn<"price">;
  error?: string;
  disabled?: boolean;
}

export function ListingPriceInput({
  registration,
  error,
  disabled,
}: ListingPriceInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="listing-price" className="font-semibold text-gray-700">
        Price <span className="text-red-500">*</span>
      </Label>
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400"
        >
          ৳
        </span>
        <Input
          id="listing-price"
          type="number"
          inputMode="decimal"
          min="0.01"
          step="0.01"
          placeholder="0.00"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className="h-11 rounded-xl border-gray-200 bg-white pl-8 text-sm focus-visible:ring-leaf"
          {...registration}
        />
      </div>
      <p className="text-xs text-gray-400">
        Set a price greater than zero. Buyers will see it in BDT.
      </p>
      {error ? (
        <p role="alert" className="text-xs text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
