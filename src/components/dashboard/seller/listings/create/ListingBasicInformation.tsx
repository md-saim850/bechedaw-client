import type { FieldErrors, UseFormRegister } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CreateListingFormValues } from "@/schemas/create-listing.schema";

interface ListingBasicInformationProps {
  register: UseFormRegister<CreateListingFormValues>;
  errors: FieldErrors<CreateListingFormValues>;
  disabled?: boolean;
}

export function ListingBasicInformation({
  register,
  errors,
  disabled,
}: ListingBasicInformationProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="listing-title" className="font-semibold text-gray-700">
          Product Title <span className="text-red-500">*</span>
        </Label>
        <Input
          id="listing-title"
          placeholder="e.g. iPhone 13 Pro Max 256GB"
          maxLength={120}
          disabled={disabled}
          aria-invalid={Boolean(errors.title)}
          className="h-11 rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf"
          {...register("title")}
        />
        {errors.title ? (
          <p role="alert" className="text-xs text-red-500">
            {errors.title.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="listing-description"
          className="font-semibold text-gray-700"
        >
          Description <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="listing-description"
          rows={5}
          placeholder="Describe the item's features, condition, accessories and any flaws buyers should know about..."
          maxLength={5000}
          disabled={disabled}
          aria-invalid={Boolean(errors.description)}
          className="min-h-28 rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf"
          {...register("description")}
        />
        {errors.description ? (
          <p role="alert" className="text-xs text-red-500">
            {errors.description.message}
          </p>
        ) : null}
      </div>
    </div>
  );
}
