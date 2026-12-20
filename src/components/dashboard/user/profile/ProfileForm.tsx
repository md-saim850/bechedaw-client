"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Check,
  Loader2,
  Lock,
  MapPin,
  Save,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  profileSchema,
  type ProfileFormValues,
} from "@/schemas/profile.schema";
import { uploadImage } from "@/lib/upload-image";
import { updateMyProfile } from "@/lib/users";
import { ProfileImageUpload } from "./ProfileImageUpload";
import type { UserProfile } from "./types";

interface ProfileFormProps {
  profile: UserProfile;
  onProfileUpdated: (profile: UserProfile) => void;
}

function toFormValues(profile: UserProfile): ProfileFormValues {
  return {
    name: profile.name,
    phone: profile.phone,
    address: {
      division: profile.address.division,
      district: profile.address.district,
      area: profile.address.area,
      fullAddress: profile.address.fullAddress,
    },
  };
}

export function ProfileForm({ profile, onProfileUpdated }: ProfileFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: toFormValues(profile),
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState(profile.image || "");
  const [imageRemoved, setImageRemoved] = useState(false);
  const [imageError, setImageError] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    reset(toFormValues(profile));
    setImageFile(null);
    setImagePreview(profile.image || "");
    setImageRemoved(false);
    setImageError("");
    setServerError("");
  }, [profile, reset]);

  useEffect(() => {
    if (!imagePreview.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const hasImageChanges = Boolean(imageFile) || imageRemoved;
  const hasUnsavedChanges = isDirty || hasImageChanges;
  const isBusy = isSubmitting || uploadingImage;

  useEffect(() => {
    if (!hasUnsavedChanges) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  useEffect(() => {
    if (!hasUnsavedChanges) return;

    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.getAttribute("href")?.startsWith("#")
      ) {
        return;
      }

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
      ) {
        return;
      }

      const confirmed = window.confirm(
        "You have unsaved changes. Leave this page and discard them?",
      );

      if (!confirmed) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
      }
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () =>
      document.removeEventListener("click", handleDocumentClick, true);
  }, [hasUnsavedChanges]);

  const handleSelectImage = useCallback((file: File) => {
    setImageError("");
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setImageRemoved(false);
  }, []);

  const handleRemoveImage = useCallback(() => {
    setImageError("");
    if (imageFile) {
      setImageFile(null);
      setImagePreview(profile.image || "");
      return;
    }
    setImagePreview("");
    setImageRemoved(true);
  }, [imageFile, profile.image]);

  const handleCancel = () => {
    if (isBusy) return;

    if (
      hasUnsavedChanges &&
      !window.confirm("Discard your unsaved changes?")
    ) {
      return;
    }

    reset(toFormValues(profile));
    setImageFile(null);
    setImagePreview(profile.image || "");
    setImageRemoved(false);
    setImageError("");
    setServerError("");
    setUploadProgress(0);

    if (hasUnsavedChanges) {
      toast.info("Changes discarded");
    }
  };

  const onSubmit = async (values: ProfileFormValues) => {
    setServerError("");
    setImageError("");

    try {
      let finalImage = imageRemoved ? "" : profile.image || "";

      if (imageFile) {
        setUploadingImage(true);
        setUploadProgress(0);
        try {
          finalImage = await uploadImage(imageFile, (percent) => {
            setUploadProgress(percent);
          });
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "Image upload failed.";
          setImageError(message);
          toast.error(message);
          return;
        } finally {
          setUploadingImage(false);
        }
      }

      const updated = await updateMyProfile({
        name: values.name.trim(),
        image: finalImage,
        phone: values.phone.trim(),
        address: {
          division: values.address.division.trim(),
          district: values.address.district.trim(),
          area: values.address.area.trim(),
          fullAddress: values.address.fullAddress.trim(),
        },
      });

      reset(toFormValues(updated));
      setImageFile(null);
      setImagePreview(updated.image || "");
      setImageRemoved(false);
      setUploadProgress(0);
      toast.success("Profile updated successfully");
      onProfileUpdated(updated);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      setServerError(message);
      toast.error(message);
    } finally {
      setUploadProgress(0);
    }
  };

  const inputClassName =
    "h-11 rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf";
  const labelClassName = "font-semibold text-gray-700";
  const errorClassName = "text-xs font-medium text-red-500";

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
          <UserRound size={20} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Profile Information
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Update your photo and personal details.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6">
        <ProfileImageUpload
          previewUrl={imagePreview}
          fileName={imageFile?.name}
          disabled={isBusy}
          uploading={uploadingImage}
          progress={uploadProgress}
          error={imageError}
          hasPendingFile={Boolean(imageFile)}
          onSelect={handleSelectImage}
          onRemove={handleRemoveImage}
        />

        <div className="border-t border-gray-100 pt-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" className={labelClassName}>
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Your full name"
                autoComplete="name"
                disabled={isBusy}
                className={inputClassName}
                {...register("name")}
              />
              {errors.name && (
                <p className={errorClassName}>{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className={labelClassName}>
                Email Address
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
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
              <Label htmlFor="phone" className={labelClassName}>
                Phone Number{" "}
                <span className="font-normal text-gray-400">(Optional)</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="e.g. +8801712345678"
                autoComplete="tel"
                disabled={isBusy}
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
              <h3 className="text-sm font-bold text-gray-900">Address</h3>
            </div>

            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="division" className={labelClassName}>
                  Division
                </Label>
                <Input
                  id="division"
                  placeholder="e.g. Dhaka"
                  disabled={isBusy}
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
                <Label htmlFor="district" className={labelClassName}>
                  District
                </Label>
                <Input
                  id="district"
                  placeholder="e.g. Dhaka"
                  disabled={isBusy}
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
                <Label htmlFor="area" className={labelClassName}>
                  Area / City
                </Label>
                <Input
                  id="area"
                  placeholder="e.g. Dhanmondi"
                  disabled={isBusy}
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
                <Label htmlFor="fullAddress" className={labelClassName}>
                  Full Address
                </Label>
                <Textarea
                  id="fullAddress"
                  rows={3}
                  placeholder="House / Road / Block, landmark, city"
                  disabled={isBusy}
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
        </div>

        {serverError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
          >
            <AlertCircle size={16} className="shrink-0" />
            {serverError}
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-xs text-gray-400">
            {hasUnsavedChanges ? (
              <>
                <AlertCircle size={14} className="text-amber-500" />
                You have unsaved changes.
              </>
            ) : (
              <>
                <Check size={14} className="text-leaf" />
                All changes are saved.
              </>
            )}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isBusy}
              className="w-full rounded-xl border-gray-200 font-semibold sm:w-auto"
            >
              <X />
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isBusy}
              className="w-full rounded-xl bg-leaf font-semibold text-white hover:bg-leaf/90 sm:w-auto"
            >
              {isBusy ? (
                <>
                  <Loader2 className="animate-spin" />
                  {uploadingImage
                    ? `Uploading image... ${uploadProgress}%`
                    : "Saving Changes..."}
                </>
              ) : (
                <>
                  <Save />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
}
