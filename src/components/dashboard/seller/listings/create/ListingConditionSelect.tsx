"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { LISTING_CONDITIONS } from "@/schemas/create-listing.schema";

interface ListingConditionSelectProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export function ListingConditionSelect({
  value,
  onChange,
  error,
  disabled = false,
}: ListingConditionSelectProps) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor="listing-condition"
        className="font-semibold text-gray-700"
      >
        Condition <span className="text-red-500">*</span>
      </Label>

      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          id="listing-condition"
          aria-invalid={Boolean(error)}
          className={cn(
            "h-11 rounded-xl border-gray-200 bg-white text-sm focus:ring-leaf",
            error && "border-red-300 focus:ring-red-400",
          )}
        >
          <SelectValue placeholder="Select a condition" />
        </SelectTrigger>
        <SelectContent className="border-gray-200 bg-white text-gray-900">
          {LISTING_CONDITIONS.map((condition) => (
            <SelectItem key={condition.value} value={condition.value}>
              {condition.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <p className="text-xs text-gray-400">
        Be honest about the item&apos;s current condition.
      </p>

      {error ? (
        <p role="alert" className="text-xs text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
