"use client";

import { useEffect, useRef, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
  Loader2,
  UploadCloud,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { uploadImage } from "@/lib/upload-image";
import { cn } from "@/lib/utils";
import {
  ALLOWED_LISTING_IMAGE_TYPES,
  MAX_LISTING_IMAGE_SIZE,
} from "@/schemas/create-listing.schema";
import {
  categoryFormSchema,
  isHttpImageUrl,
  type CategoryFormValues,
} from "@/schemas/category.schema";
import type { AdminCategory, CategoryPayload } from "./types";

interface CategoryFormProps {
  category?: AdminCategory | null;
  isSubmitting?: boolean;
  serverError?: string | null;
  onCancel: () => void;
  onSubmit: (payload: CategoryPayload) => void | Promise<void>;
}

const MAX_IMAGE_SIZE_LABEL = `${Math.round(
  MAX_LISTING_IMAGE_SIZE / (1024 * 1024),
)}MB`;

function toFormValues(category?: AdminCategory | null): CategoryFormValues {
  return {
    name: category?.name ?? "",
    description: category?.description ?? "",
    image: category?.image ?? "",
    isActive: category?.isActive ?? true,
  };
}

export function CategoryForm({
  category = null,
  isSubmitting = false,
  serverError = null,
  onCancel,
  onSubmit,
}: CategoryFormProps) {
  const isEdit = Boolean(category);
  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting: formSubmitting },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: toFormValues(category),
    mode: "onTouched",
  });

  const [previewError, setPreviewError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    reset(toFormValues(category));
    setPreviewError(false);
    setUploadError("");
    setUploadProgress(0);
  }, [category, reset]);

  const watchedImage = useWatch({ control, name: "image" }) ?? "";
  const imageValue = watchedImage.trim();
  const canPreview = imageValue.length > 0 && isHttpImageUrl(imageValue);

  useEffect(() => {
    setPreviewError(false);
  }, [imageValue]);

  const busy = isSubmitting || formSubmitting || uploading;

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || busy) return;

    const isAllowedType = (
      ALLOWED_LISTING_IMAGE_TYPES as readonly string[]
    ).includes(file.type);

    if (!isAllowedType) {
      setUploadError("Use a JPG, PNG, WebP or GIF image.");
      return;
    }
    if (file.size > MAX_LISTING_IMAGE_SIZE) {
      setUploadError(`Image must be ${MAX_IMAGE_SIZE_LABEL} or smaller.`);
      return;
    }
    if (file.size === 0) {
      setUploadError("The selected image file is empty.");
      return;
    }

    setUploadError("");
    setUploading(true);
    setUploadProgress(0);

    try {
      const url = await uploadImage(file, setUploadProgress);
      setValue("image", url, { shouldDirty: true, shouldValidate: true });
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : "Unable to upload image",
      );
    } finally {
      setUploading(false);
    }
  };

  const submitForm = handleSubmit(async (values) => {
    await onSubmit({
      name: values.name.trim(),
      description: values.description.trim(),
      image: values.image.trim() ? values.image.trim() : null,
      isActive: values.isActive,
    });
  });

  return (
    <form onSubmit={submitForm} className="space-y-5" noValidate>
      {serverError ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-sm text-red-700"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <div className="space-y-1.5">
        <Label htmlFor="category-name" className="font-semibold text-gray-700">
          Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="category-name"
          placeholder="e.g. Electronics"
          autoComplete="off"
          disabled={busy}
          aria-invalid={Boolean(errors.name)}
          className={cn(
            "h-10 rounded-xl border-gray-200 text-sm focus-visible:ring-leaf",
            errors.name && "border-red-300 focus-visible:ring-red-400",
          )}
          {...register("name")}
        />
        {errors.name ? (
          <p role="alert" className="text-xs text-red-500">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="category-description"
          className="font-semibold text-gray-700"
        >
          Description
        </Label>
        <Textarea
          id="category-description"
          rows={3}
          placeholder="Describe what buyers can find in this category..."
          disabled={busy}
          aria-invalid={Boolean(errors.description)}
          className={cn(
            "resize-none rounded-xl border-gray-200 text-sm focus-visible:ring-leaf",
            errors.description && "border-red-300 focus-visible:ring-red-400",
          )}
          {...register("description")}
        />
        {errors.description ? (
          <p role="alert" className="text-xs text-red-500">
            {errors.description.message}
          </p>
        ) : (
          <p className="text-xs text-gray-400">
            Optional. Shown to admins and can help identify the category.
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="category-image" className="font-semibold text-gray-700">
          Category Image
        </Label>

        <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-gray-200 bg-mint/40">
          {canPreview && !previewError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageValue}
              alt="Category image preview"
              className="h-full w-full object-cover"
              onError={() => setPreviewError(true)}
            />
          ) : (
            <div className="flex flex-col items-center gap-2 px-4 text-center text-leaf">
              <ImageIcon size={26} aria-hidden="true" />
              <p className="text-xs font-medium text-gray-500">
                {imageValue && !canPreview
                  ? "Enter a valid http(s) URL to preview the image."
                  : previewError
                    ? "Could not load the image from this URL."
                    : "Image preview will appear here."}
              </p>
            </div>
          )}
          {imageValue ? (
            <button
              type="button"
              onClick={() =>
                setValue("image", "", {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              disabled={busy}
              aria-label="Remove category image"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-gray-500 shadow-sm transition hover:bg-white hover:text-red-600 disabled:opacity-50"
            >
              <X size={14} />
            </button>
          ) : null}
        </div>

        <Input
          id="category-image"
          type="url"
          placeholder="https://example.com/category.jpg"
          disabled={busy}
          aria-invalid={Boolean(errors.image)}
          className={cn(
            "h-10 rounded-xl border-gray-200 text-sm focus-visible:ring-leaf",
            errors.image && "border-red-300 focus-visible:ring-red-400",
          )}
          {...register("image")}
        />

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept={ALLOWED_LISTING_IMAGE_TYPES.join(",")}
            onChange={handleUpload}
            disabled={busy}
            className="sr-only"
            id="category-image-file"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={busy}
            className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
          >
            {uploading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <UploadCloud size={14} />
            )}
            {uploading ? `Uploading ${uploadProgress}%` : "Upload image"}
          </Button>
          <span className="text-xs text-gray-400">
            JPG, PNG, WebP or GIF up to {MAX_IMAGE_SIZE_LABEL}
          </span>
        </div>

        {uploadError || errors.image ? (
          <p role="alert" className="text-xs text-red-500">
            {uploadError || errors.image?.message}
          </p>
        ) : null}
      </div>

      <Controller
        control={control}
        name="isActive"
        render={({ field }) => (
          <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
            <Checkbox
              id="category-active"
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)}
              disabled={busy}
              className="mt-0.5 border-gray-300 data-[state=checked]:border-leaf data-[state=checked]:bg-leaf data-[state=checked]:text-white"
            />
            <div className="space-y-0.5">
              <Label
                htmlFor="category-active"
                className="cursor-pointer font-semibold text-gray-800"
              >
                Active category
              </Label>
              <p className="text-xs text-gray-500">
                Active categories are available to sellers when creating
                listings. Inactive categories stay hidden from selection.
              </p>
            </div>
          </div>
        )}
      />

      <div className="flex flex-col-reverse gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={busy}
          className="rounded-xl border-gray-200 text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-leaf text-white hover:bg-leaf/90"
        >
          {isSubmitting || formSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              {isEdit ? "Saving..." : "Creating..."}
            </>
          ) : (
            <>
              <CheckCircle2 size={16} />
              {isEdit ? "Save Changes" : "Create Category"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
