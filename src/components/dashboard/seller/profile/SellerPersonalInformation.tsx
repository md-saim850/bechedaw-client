import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Lock, MapPin, UserRound } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { SellerProfileFormValues } from "@/schemas/seller-profile.schema";

interface SellerPersonalInformationProps {
  email: string;
  disabled: boolean;
  register: UseFormRegister<SellerProfileFormValues>;
  errors: FieldErrors<SellerProfileFormValues>;
}

const inputClassName =
  "h-11 rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf";
const labelClassName = "font-semibold text-gray-700";
const errorClassName = "text-xs font-medium text-red-500";

export function SellerPersonalInformation({
  email,
  disabled,
  register,
  errors,
}: SellerPersonalInformationProps) {
  return (
    <section aria-labelledby="seller-personal-information-heading">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
          <UserRound size={20} />
        </div>
        <div>
          <h2
            id="seller-personal-information-heading"
            className="text-lg font-bold text-gray-900"
          >
            Personal Information
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Your personal details as shown on the marketplace.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="seller-name" className={labelClassName}>
            Full Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="seller-name"
            placeholder="Your full name"
            autoComplete="name"
            disabled={disabled}
            className={inputClassName}
            {...register("name")}
          />
          {errors.name && (
            <p className={errorClassName}>{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="seller-email" className={labelClassName}>
            Email Address
          </Label>
          <div className="relative">
            <Input
              id="seller-email"
              type="email"
              value={email}
              readOnly
              disabled
              aria-readonly="true"
              className="h-11 cursor-not-allowed rounded-xl border-gray-200 bg-gray-50 pr-10 text-sm text-gray-500 opacity-100"
            />
            <Lock
              size={15}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
          <p className="text-xs text-gray-400">
            Email cannot be changed from your profile.
          </p>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="seller-phone" className={labelClassName}>
            Phone Number{" "}
            <span className="font-normal text-gray-400">(Optional)</span>
          </Label>
          <Input
            id="seller-phone"
            type="tel"
            placeholder="e.g. +8801712345678"
            autoComplete="tel"
            disabled={disabled}
            className={inputClassName}
            {...register("phone")}
          />
          {errors.phone && (
            <p className={errorClassName}>{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-2">
          <MapPin size={17} className="text-leaf" />
          <h3 className="text-sm font-bold text-gray-900">
            Address / Location
          </h3>
        </div>

        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="seller-division" className={labelClassName}>
              Division
            </Label>
            <Input
              id="seller-division"
              placeholder="e.g. Dhaka"
              disabled={disabled}
              className={inputClassName}
              {...register("address.division")}
            />
            {errors.address?.division && (
              <p className={errorClassName}>
                {errors.address.division.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="seller-district" className={labelClassName}>
              District
            </Label>
            <Input
              id="seller-district"
              placeholder="e.g. Dhaka"
              disabled={disabled}
              className={inputClassName}
              {...register("address.district")}
            />
            {errors.address?.district && (
              <p className={errorClassName}>
                {errors.address.district.message}
              </p>
            )}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="seller-area" className={labelClassName}>
              Area / City
            </Label>
            <Input
              id="seller-area"
              placeholder="e.g. Dhanmondi"
              disabled={disabled}
              className={inputClassName}
              {...register("address.area")}
            />
            {errors.address?.area && (
              <p className={errorClassName}>
                {errors.address.area.message}
              </p>
            )}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="seller-full-address" className={labelClassName}>
              Full Address
            </Label>
            <Textarea
              id="seller-full-address"
              rows={3}
              placeholder="House / Road / Block, landmark, city"
              disabled={disabled}
              className="rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf"
              {...register("address.fullAddress")}
            />
            {errors.address?.fullAddress && (
              <p className={errorClassName}>
                {errors.address.fullAddress.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
