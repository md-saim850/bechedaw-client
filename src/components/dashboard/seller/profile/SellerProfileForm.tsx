"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Store,
} from "lucide-react";
import { toast } from "sonner";

import {
  sellerProfileSchema,
  type SellerProfileFormValues,
} from "@/schemas/seller-profile.schema";
import { uploadImage } from "@/lib/upload-image";
import { updateSellerProfile } from "@/lib/seller-profile";
import { ProfileSaveActions } from "./ProfileSaveActions";
import { SellerBusinessInformation } from "./SellerBusinessInformation";
import { SellerPersonalInformation } from "./SellerPersonalInformation";
import { SellerProfileImage } from "./SellerProfileImage";
import type { SellerProfile } from "./types";

interface SellerProfileFormProps {
  profile: SellerProfile;
  onProfileUpdated: (profile: SellerProfile) => void;
}

function toFormValues(profile: SellerProfile): SellerProfileFormValues {
  return {
    name: profile.name,
    phone: profile.phone,
    address: {
      division: profile.address.division,
      district: profile.address.district,
      area: profile.address.area,
      fullAddress: profile.address.fullAddress,
    },
    business: {
      businessName: profile.business.businessName,
      description: profile.business.description,
      phone: profile.business.phone,
      address: profile.business.address,
    },
  };
}

export function SellerProfileForm({
  profile,
  onProfileUpdated,
}: SellerProfileFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SellerProfileFormValues>({
    resolver: zodResolver(sellerProfileSchema),
    defaultValues: toFormValues(profile),
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState(profile.image || "");
  const [imageRemoved, setImageRemoved] = useState(false);
  const [imageError, setImageError] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const submittingRef = useRef(false);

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
    if (isDirty || imageFile || imageRemoved) {
      setSuccessMessage("");
    }
  }, [isDirty, imageFile, imageRemoved]);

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
    setSuccessMessage("");

    if (hasUnsavedChanges) {
      toast.info("Changes discarded");
    }
  };

  const onSubmit = async (values: SellerProfileFormValues) => {
    if (submittingRef.current) return;
    submittingRef.current = true;

    setServerError("");
    setImageError("");
    setSuccessMessage("");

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

      const updated = await updateSellerProfile({
        name: values.name.trim(),
        image: finalImage,
        phone: values.phone.trim(),
        address: {
          division: values.address.division.trim(),
          district: values.address.district.trim(),
          area: values.address.area.trim(),
          fullAddress: values.address.fullAddress.trim(),
        },
        business: {
          businessName: values.business.businessName.trim(),
          description: values.business.description.trim(),
          phone: values.business.phone.trim(),
          address: values.business.address.trim(),
        },
      });

      reset(toFormValues(updated));
      setImageFile(null);
      setImagePreview(updated.image || "");
      setImageRemoved(false);
      setUploadProgress(0);
      setSuccessMessage("Seller profile updated successfully.");
      toast.success("Seller profile updated successfully");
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
      submittingRef.current = false;
    }
  };

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
          <Store size={20} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Profile Information
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Update your photo, personal details and business information.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-6">
        <SellerProfileImage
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
          <SellerPersonalInformation
            email={profile.email}
            disabled={isBusy}
            register={register}
            errors={errors}
          />
        </div>

        <div className="border-t border-gray-100 pt-6">
          <SellerBusinessInformation
            disabled={isBusy}
            register={register}
            errors={errors}
          />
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

        {successMessage && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-medium text-leaf"
          >
            <CheckCircle2 size={16} className="shrink-0" />
            {successMessage}
          </div>
        )}

        <ProfileSaveActions
          isBusy={isBusy}
          uploadingImage={uploadingImage}
          uploadProgress={uploadProgress}
          hasUnsavedChanges={hasUnsavedChanges}
          onCancel={handleCancel}
        />
      </form>
    </section>
  );
}
