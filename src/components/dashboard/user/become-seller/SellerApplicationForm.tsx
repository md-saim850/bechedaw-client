"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  FileText,
  Image as ImageIcon,
  Loader2,
  Send,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  sellerApplicationSchema,
  type SellerApplicationFormValues,
} from "@/schemas/seller-application.schema";
import { uploadImage } from "@/lib/upload-image";
import {
  resubmitSellerApplication,
  submitSellerApplication,
} from "@/lib/seller-applications";
import type { SellerApplication } from "./types";

const MAX_LOGO_SIZE = 2 * 1024 * 1024;
const MAX_DOCUMENT_SIZE = 5 * 1024 * 1024;
const ALLOWED_DOCUMENT_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

interface SellerApplicationFormProps {
  application?: SellerApplication | null;
  onSuccess: (application: SellerApplication) => void;
  onCancel?: () => void;
}

export function SellerApplicationForm({
  application,
  onSuccess,
  onCancel,
}: SellerApplicationFormProps) {
  const isResubmit = application?.status === "rejected";

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState(application?.logo ?? "");
  const [logoError, setLogoError] = useState("");
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [documentError, setDocumentError] = useState("");
  const [serverError, setServerError] = useState("");
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (logoPreview.startsWith("blob:")) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SellerApplicationFormValues>({
    resolver: zodResolver(sellerApplicationSchema),
    defaultValues: {
      businessName: application?.businessName ?? "",
      description: application?.description ?? "",
      address: application?.address ?? "",
      phone: application?.phone ?? "",
    },
  });

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setLogoError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_LOGO_SIZE) {
      setLogoError("Logo image must be 2MB or smaller.");
      event.target.value = "";
      return;
    }

    setLogoError("");
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const clearLogoSelection = () => {
    setLogoFile(null);
    setLogoPreview(application?.logo ?? "");
    setLogoError("");
    if (logoInputRef.current) logoInputRef.current.value = "";
  };

  const handleDocumentChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_DOCUMENT_TYPES.includes(file.type)) {
      setDocumentError("Upload a PDF, JPG, PNG or WebP file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_DOCUMENT_SIZE) {
      setDocumentError("Verification document must be 5MB or smaller.");
      event.target.value = "";
      return;
    }

    setDocumentError("");
    setDocumentFile(file);
  };

  const clearDocumentSelection = () => {
    setDocumentFile(null);
    setDocumentError("");
    if (documentInputRef.current) documentInputRef.current.value = "";
  };

  const onSubmit = async (values: SellerApplicationFormValues) => {
    setServerError("");

    if (!documentFile && !application?.documentUrl) {
      setDocumentError("Verification document is required.");
      toast.error("Verification document is required.");
      return;
    }

    try {
      let finalLogo = logoPreview.trim();

      if (logoFile) {
        setUploadingLogo(true);
        try {
          finalLogo = await uploadImage(logoFile);
        } finally {
          setUploadingLogo(false);
        }
      }

      const formData = new FormData();
      formData.append("businessName", values.businessName);
      formData.append("description", values.description);
      formData.append("address", values.address);
      formData.append("phone", values.phone);
      if (finalLogo) formData.append("logo", finalLogo);
      if (documentFile) formData.append("document", documentFile);

      const saved =
        isResubmit && application
          ? await resubmitSellerApplication(application._id, formData)
          : await submitSellerApplication(formData);

      toast.success(
        isResubmit
          ? "Your seller application has been resubmitted for review"
          : "Your seller application has been submitted",
      );
      onSuccess(saved);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      setServerError(message);
      toast.error(message);
    }
  };

  const inputClassName =
    "h-11 rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf";
  const labelClassName = "font-semibold text-gray-700";
  const errorClassName = "text-xs text-red-500";

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-gray-900">
          {isResubmit ? "Update & Resubmit Application" : "Seller Application"}
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          {isResubmit
            ? "Update your business details and resubmit for review."
            : "Tell us about your business so our team can review your application."}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="businessName" className={labelClassName}>
              Business Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="businessName"
              placeholder="e.g. Saim's Gadget Store"
              disabled={isSubmitting}
              className={inputClassName}
              {...register("businessName")}
            />
            {errors.businessName && (
              <p className={errorClassName}>{errors.businessName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className={labelClassName}>
              Contact Phone <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="01XXXXXXXXX"
              disabled={isSubmitting}
              className={inputClassName}
              {...register("phone")}
            />
            {errors.phone && (
              <p className={errorClassName}>{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description" className={labelClassName}>
            Business Description <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="description"
            rows={4}
            placeholder="Tell buyers about your business and the products you plan to sell..."
            disabled={isSubmitting}
            className="rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf"
            {...register("description")}
          />
          {errors.description && (
            <p className={errorClassName}>{errors.description.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" className={labelClassName}>
            Business Address <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="address"
            rows={2}
            placeholder="House / Road / Area, City"
            disabled={isSubmitting}
            className="rounded-xl border-gray-200 bg-white text-sm focus-visible:ring-leaf"
            {...register("address")}
          />
          {errors.address && (
            <p className={errorClassName}>{errors.address.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="logo" className={labelClassName}>
            Business Logo / Profile Image{" "}
            <span className="font-normal text-gray-400">(Optional)</span>
          </Label>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-green-200 bg-mint">
              {logoPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logoPreview}
                  alt="Business logo preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImageIcon className="h-8 w-8 text-leaf/60" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <Input
                id="logo"
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                disabled={isSubmitting}
                className="cursor-pointer rounded-xl border-gray-200 file:mr-3 file:rounded-lg file:border-0 file:bg-green-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-leaf"
              />

              <p className="mt-2 text-xs text-gray-400">
                JPG, PNG or WebP. Maximum size 2MB. Uploaded securely via ImgBB.
              </p>

              {logoError && (
                <p className="mt-1 text-xs text-red-500">{logoError}</p>
              )}

              {logoFile && (
                <div className="mt-1 flex items-center gap-2">
                  <p className="truncate text-xs font-medium text-leaf">
                    {logoFile.name}
                  </p>
                  <button
                    type="button"
                    onClick={clearLogoSelection}
                    className="text-xs text-gray-400 hover:text-red-500"
                    aria-label="Remove selected logo"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="document" className={labelClassName}>
            Business Verification Document{" "}
            <span className="text-red-500">*</span>
          </Label>

          <div className="rounded-2xl border border-dashed border-green-200 bg-mint/40 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-leaf shadow-sm">
                <FileText size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <Input
                  id="document"
                  ref={documentInputRef}
                  type="file"
                  accept=".pdf,application/pdf,image/jpeg,image/png,image/webp"
                  onChange={handleDocumentChange}
                  disabled={isSubmitting}
                  className="cursor-pointer rounded-xl border-gray-200 bg-white file:mr-3 file:rounded-lg file:border-0 file:bg-green-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-leaf"
                />

                <p className="mt-2 text-xs text-gray-500">
                  PDF, JPG, PNG or WebP. Maximum size 5MB. Your document is
                  stored privately and visible only to you and admins.
                </p>

                {application?.documentUrl && !documentFile && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-leaf">
                    <Upload size={13} />
                    Current verification document on file. Upload a new file to
                    replace it.
                  </p>
                )}

                {documentError && (
                  <p className="mt-1 text-xs text-red-500">{documentError}</p>
                )}

                {documentFile && (
                  <div className="mt-2 flex items-center gap-2">
                    <p className="truncate text-xs font-medium text-leaf">
                      {documentFile.name} (
                      {(documentFile.size / 1024).toFixed(0)} KB)
                    </p>
                    <button
                      type="button"
                      onClick={clearDocumentSelection}
                      className="text-gray-400 hover:text-red-500"
                      aria-label="Remove selected document"
                    >
                      <X size={14} />
                    </button>
                  </div>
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

        <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center">
          <Button
            type="submit"
            disabled={isSubmitting || uploadingLogo}
            className="w-full rounded-xl bg-leaf text-white hover:bg-leaf/90 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" />
                {uploadingLogo
                  ? "Uploading logo..."
                  : isResubmit
                    ? "Resubmitting..."
                    : "Submitting..."}
              </>
            ) : (
              <>
                <Send />
                {isResubmit ? "Resubmit Application" : "Submit Application"}
              </>
            )}
          </Button>

          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              className="w-full rounded-xl border-gray-200 sm:w-auto"
            >
              Cancel
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}
