import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Phone, Store } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { SellerProfileFormValues } from "@/schemas/seller-profile.schema";

interface SellerBusinessInformationProps {
  disabled: boolean;
  register: UseFormRegister<SellerProfileFormValues>;
  errors: FieldErrors<SellerProfileFormValues>;
}

const inputClassName =
  "h-11 rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf";
const labelClassName = "font-semibold text-gray-700";
const errorClassName = "text-xs font-medium text-red-500";

export function SellerBusinessInformation({
  disabled,
  register,
  errors,
}: SellerBusinessInformationProps) {
  return (
    <section aria-labelledby="seller-business-information-heading">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
          <Store size={20} />
        </div>
        <div>
          <h2
            id="seller-business-information-heading"
            className="text-lg font-bold text-gray-900"
          >
            Business Information
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Storefront details buyers see when they purchase from you.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="seller-business-name" className={labelClassName}>
            Business Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="seller-business-name"
            placeholder="e.g. Saim Electronics"
            autoComplete="organization"
            disabled={disabled}
            className={inputClassName}
            {...register("business.businessName")}
          />
          {errors.business?.businessName && (
            <p className={errorClassName}>
              {errors.business.businessName.message}
            </p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="seller-business-description" className={labelClassName}>
            Business Description <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="seller-business-description"
            rows={4}
            placeholder="Tell buyers what your store sells and what makes it special."
            disabled={disabled}
            className="rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf"
            {...register("business.description")}
          />
          {errors.business?.description && (
            <p className={errorClassName}>
              {errors.business.description.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-2">
          <Phone size={17} className="text-leaf" />
          <h3 className="text-sm font-bold text-gray-900">
            Business Contact Information
          </h3>
        </div>

        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="seller-business-phone" className={labelClassName}>
              Business Phone <span className="text-red-500">*</span>
            </Label>
            <Input
              id="seller-business-phone"
              type="tel"
              placeholder="e.g. +8801712345678"
              autoComplete="tel"
              disabled={disabled}
              className={inputClassName}
              {...register("business.phone")}
            />
            {errors.business?.phone && (
              <p className={errorClassName}>
                {errors.business.phone.message}
              </p>
            )}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="seller-business-address" className={labelClassName}>
              Business Address <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="seller-business-address"
              rows={3}
              placeholder="Shop / office address, area, city"
              disabled={disabled}
              className="rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf"
              {...register("business.address")}
            />
            {errors.business?.address && (
              <p className={errorClassName}>
                {errors.business.address.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
