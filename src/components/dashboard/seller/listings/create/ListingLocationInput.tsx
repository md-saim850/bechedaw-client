import { MapPin } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ListingLocationInputProps {
  registration: UseFormRegisterReturn<"location">;
  error?: string;
  disabled?: boolean;
}

export function ListingLocationInput({
  registration,
  error,
  disabled,
}: ListingLocationInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="listing-location" className="font-semibold text-gray-700">
        Location <span className="text-red-500">*</span>
      </Label>
      <div className="relative">
        <MapPin
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <Input
          id="listing-location"
          placeholder="e.g. Dhanmondi, Dhaka"
          maxLength={200}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className="h-11 rounded-xl border-gray-200 bg-white pl-9 text-sm focus-visible:ring-leaf"
          {...registration}
        />
      </div>
      <p className="text-xs text-gray-400">
        Help buyers know where the item can be picked up or delivered from.
      </p>
      {error ? (
        <p role="alert" className="text-xs text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
