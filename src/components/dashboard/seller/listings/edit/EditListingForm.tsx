"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowLeft,
  Image as ImageIcon,
  Package,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  getListingCategories,
  updateSellerListing,
} from "@/lib/seller-listings";
import { uploadImage } from "@/lib/upload-image";
import {
  MAX_LISTING_IMAGES,
  createListingSchema,
  type CreateListingFormValues,
  type ListingCondition,
} from "@/schemas/create-listing.schema";
import { ListingStatusBadge } from "../ListingStatusBadge";
import type {
  ListingCategoryOption,
  SellerListingDetail,
  UpdateSellerListingPayload,
} from "../types";
import { ListingBasicInformation } from "../create/ListingBasicInformation";
import { ListingCategorySelect } from "../create/ListingCategorySelect";
import { ListingConditionSelect } from "../create/ListingConditionSelect";
import type { CreateListingImage } from "../create/types";
import { ListingLocationInput } from "../create/ListingLocationInput";
import { ListingPreview } from "../create/ListingPreview";
import { ListingPriceInput } from "../create/ListingPriceInput";
import { ExistingListingImages } from "./ExistingListingImages";
import { ListingUpdateActions } from "./ListingUpdateActions";
import { NewListingImageUploader } from "./NewListingImageUploader";
import type { ExistingListingImage } from "./types";

interface EditListingFormProps {
  listing: SellerListingDetail;
}

export function EditListingForm({ listing }: EditListingFormProps) {
  const router = useRouter();

  const initialValues = useMemo<CreateListingFormValues>(
    () => ({
      title: listing.title,
      description: listing.description,
      categoryId: listing.categoryId,
      condition: listing.condition,
      price: String(listing.price ?? ""),
      location: listing.location,
      images: listing.images,
    }),
    [listing],
  );

  const initialExistingImages = useMemo<ExistingListingImage[]>(
    () =>
      listing.images.map((url, index) => ({
        id: `existing-${index}-${url}`,
        url,
      })),
    [listing],
  );

  const [existingImages, setExistingImages] = useState<ExistingListingImage[]>(
    initialExistingImages,
  );
  const [newImages, setNewImages] = useState<CreateListingImage[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [serverError, setServerError] = useState("");

  const [categories, setCategories] = useState<ListingCategoryOption[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [categoriesReloadKey, setCategoriesReloadKey] = useState(0);

  const existingImagesRef = useRef<ExistingListingImage[]>(existingImages);
  const newImagesRef = useRef<CreateListingImage[]>([]);

  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    setError,
    clearErrors,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<CreateListingFormValues>({
    resolver: zodResolver(createListingSchema),
    defaultValues: initialValues,
    mode: "onTouched",
  });

  useEffect(() => {
    let active = true;
    setCategoriesLoading(true);
    setCategoriesError(null);

    getListingCategories()
      .then((result) => {
        if (!active) return;
        setCategories(Array.isArray(result) ? result : []);
      })
      .catch((loadError) => {
        if (!active) return;
        setCategoriesError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load categories",
        );
      })
      .finally(() => {
        if (active) setCategoriesLoading(false);
      });

    return () => {
      active = false;
    };
  }, [categoriesReloadKey]);

  // Legacy listings stored ids such as "cat-electronics"; map them onto the
  // managed category option so editing keeps the selected category visible.
  useEffect(() => {
    if (categoriesLoading || categories.length === 0) return;
    const current = getValues("categoryId");
    if (!current || categories.some((category) => category.value === current)) {
      return;
    }

    const legacySlug = current
      .replace(/^cat-/i, "")
      .replace(/_/g, "-")
      .toLowerCase();
    const match = categories.find((category) => {
      const candidateSlug =
        category.slug?.toLowerCase() ||
        category.label
          .toLowerCase()
          .replace(/&/g, "and")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
      return candidateSlug === legacySlug;
    });

    if (match) {
      setValue("categoryId", match.value, {
        shouldDirty: false,
        shouldValidate: false,
      });
    }
  }, [categories, categoriesLoading, getValues, setValue]);

  useEffect(() => {
    existingImagesRef.current = existingImages;
  }, [existingImages]);

  useEffect(() => {
    newImagesRef.current = newImages;
  }, [newImages]);

  useEffect(() => {
    return () => {
      newImagesRef.current.forEach((image) => {
        URL.revokeObjectURL(image.previewUrl);
      });
    };
  }, []);

  const existingIdsKey = existingImages.map((image) => image.id).join("|");
  const newIdsKey = newImages.map((image) => image.id).join("|");

  useEffect(() => {
    const values = [
      ...existingImagesRef.current.map((image) => image.url),
      ...newImagesRef.current.map((image) => `new:${image.id}`),
    ];

    setValue("images", values, {
      shouldDirty: false,
      shouldValidate: false,
    });

    if (values.length > 0) clearErrors("images");
  }, [existingIdsKey, newIdsKey, setValue, clearErrors]);

  const updateImage = useCallback(
    (imageId: string, patch: Partial<CreateListingImage>) => {
      const next = newImagesRef.current.map((image) =>
        image.id === imageId ? { ...image, ...patch } : image,
      );
      newImagesRef.current = next;
      setNewImages(next);
    },
    [],
  );

  const handleAddFiles = useCallback((files: File[]) => {
    const currentNew = newImagesRef.current;
    const remaining = Math.max(
      0,
      MAX_LISTING_IMAGES -
        existingImagesRef.current.length -
        currentNew.length,
    );
    const accepted = files.slice(0, remaining);
    if (accepted.length === 0) return;

    const timestamp = Date.now();
    const added: CreateListingImage[] = accepted.map((file, index) => ({
      id: `${timestamp}-${index}-${Math.random().toString(36).slice(2)}`,
      file,
      previewUrl: URL.createObjectURL(file),
      status: "pending",
      progress: 0,
    }));

    newImagesRef.current = [...currentNew, ...added];
    setNewImages(newImagesRef.current);
  }, []);

  const handleRemoveNewImage = useCallback((imageId: string) => {
    const target = newImagesRef.current.find((image) => image.id === imageId);
    if (target) URL.revokeObjectURL(target.previewUrl);

    const next = newImagesRef.current.filter((image) => image.id !== imageId);
    newImagesRef.current = next;
    setNewImages(next);
  }, []);

  const handleRemoveExistingImage = useCallback((imageId: string) => {
    const next = existingImagesRef.current.filter(
      (image) => image.id !== imageId,
    );
    existingImagesRef.current = next;
    setExistingImages(next);
  }, []);

  const uploadProgress = useMemo(() => {
    if (newImages.length === 0) return 0;
    const total = newImages.reduce((sum, image) => {
      if (image.status === "uploaded") return sum + 100;
      if (image.status === "uploading") return sum + image.progress;
      return sum;
    }, 0);
    return Math.round(total / newImages.length);
  }, [newImages]);

  const title = useWatch({ control, name: "title" }) ?? "";
  const description = useWatch({ control, name: "description" }) ?? "";
  const categoryId = useWatch({ control, name: "categoryId" }) ?? "";
  const condition = useWatch({ control, name: "condition" }) ?? "";
  const price = useWatch({ control, name: "price" }) ?? "";
  const location = useWatch({ control, name: "location" }) ?? "";

  const selectedCategoryLabel = useMemo(
    () =>
      categories.find((category) => category.value === categoryId)?.label ?? "",
    [categories, categoryId],
  );

  const isBusy = isSubmitting || uploadingImages;
  const isEditLocked = listing.isEditLocked;
  const isFormDisabled = isBusy || isEditLocked;

  const hasImageChanges = useMemo(() => {
    if (newImages.length > 0) return true;
    const original = listing.images;
    if (existingImages.length !== original.length) return true;
    return existingImages.some((image, index) => image.url !== original[index]);
  }, [existingImages, listing.images, newImages.length]);

  const hasDraft = isDirty || hasImageChanges;

  useEffect(() => {
    if (!hasDraft) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasDraft]);

  const handleCancel = useCallback(() => {
    if (isBusy) return;

    if (
      hasDraft &&
      !window.confirm(
        "Discard your unsaved changes to this listing? Your edits will be lost.",
      )
    ) {
      return;
    }

    router.push("/dashboard/seller/listings");
  }, [hasDraft, isBusy, router]);

  const onSubmit = async (values: CreateListingFormValues) => {
    setServerError("");

    if (isEditLocked) {
      const message =
        "This listing is reserved, sold, or has confirmed or paid orders and can no longer be edited.";
      setServerError(message);
      toast.error(message);
      return;
    }

    const retainedExisting = existingImagesRef.current.map(
      (image) => image.url,
    );
    const currentNew = newImagesRef.current;

    if (retainedExisting.length + currentNew.length === 0) {
      setError("images", {
        type: "manual",
        message: "At least one product image is required",
      });
      toast.error("Please keep or add at least one product image.");
      return;
    }

    if (retainedExisting.length + currentNew.length > MAX_LISTING_IMAGES) {
      setError("images", {
        type: "manual",
        message: `You can upload up to ${MAX_LISTING_IMAGES} images`,
      });
      toast.error(`A listing can have up to ${MAX_LISTING_IMAGES} images.`);
      return;
    }

    setUploadingImages(true);

    try {
      const newImageUrls: string[] = [];

      for (const image of currentNew) {
        if (image.status === "uploaded" && image.url) {
          newImageUrls.push(image.url);
          continue;
        }

        updateImage(image.id, {
          status: "uploading",
          progress: 0,
          error: undefined,
        });

        try {
          const url = await uploadImage(image.file, (progress) => {
            updateImage(image.id, { progress });
          });

          updateImage(image.id, {
            status: "uploaded",
            progress: 100,
            url,
            error: undefined,
          });
          newImageUrls.push(url);
        } catch (uploadError) {
          const message =
            uploadError instanceof Error
              ? uploadError.message
              : "Image upload failed.";
          updateImage(image.id, {
            status: "error",
            progress: 0,
            error: message,
          });
          setServerError(
            `Could not upload "${image.file.name}". ${message}`,
          );
          toast.error(`Failed to upload ${image.file.name}`);
          return;
        }
      }

      const payload: UpdateSellerListingPayload = {
        title: values.title.trim(),
        description: values.description.trim(),
        categoryId: values.categoryId,
        condition: values.condition as ListingCondition,
        price: Number(values.price),
        location: values.location.trim(),
        images: [...retainedExisting, ...newImageUrls],
      };

      const updated = await updateSellerListing(listing._id, payload);
      const needsReview =
        (listing.status === "approved" ||
          listing.status === "active" ||
          listing.status === "rejected") &&
        updated.status === "pending";

      toast.success(
        needsReview ? "Changes submitted for review" : "Listing updated",
        {
          description: needsReview
            ? "Your updated listing is Pending until an admin approves the changes."
            : "Your listing changes have been saved.",
        },
      );
      router.push("/dashboard/seller/listings");
      router.refresh();
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to update listing.";
      setServerError(message);
      toast.error(message);
    } finally {
      setUploadingImages(false);
    }
  };

  const isApproved =
    listing.status === "approved" || listing.status === "active";
  const isRejected = listing.status === "rejected";
  const previewStatusLabel = isApproved
    ? "Live Listing"
    : listing.status === "pending"
      ? "Pending Review"
      : listing.status === "rejected"
        ? "Rejected"
        : listing.status === "sold"
          ? "Sold"
          : listing.status === "reserved"
            ? "Reserved"
            : "Listing Preview";
  const previewReviewNote = isEditLocked
    ? "This listing is locked because it is reserved, sold, or has confirmed or paid orders. Order-related information is protected."
    : isApproved
      ? "Changes to approved listing details are resubmitted for admin approval before they go live again."
      : isRejected
        ? "Saving changes to this rejected listing resubmits it for admin review as Pending."
        : "Edits to this listing keep its current moderation status until an admin reviews it.";

  const previewImageUrl =
    existingImages[0]?.url ?? newImages[0]?.previewUrl ?? null;
  const totalImages = existingImages.length + newImages.length;

  return (
    <div className="space-y-6 sm:space-y-7">
      <header>
        <Link
          href="/dashboard/seller/listings"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 transition hover:text-leaf"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to My Listings
        </Link>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-leaf">
          Seller Dashboard
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-black text-ink sm:text-3xl">
            Edit Listing
          </h1>
          <ListingStatusBadge status={listing.status} />
        </div>
        <p className="mt-1.5 max-w-xl text-sm text-gray-500">
          Update your product information, photos and pricing. Existing images
          stay in place unless you remove them.
        </p>
      </header>

      {isEditLocked ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800"
        >
          <ShieldAlert
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>
            This listing is reserved, sold, or has confirmed or paid orders.
            Order-related information is protected, so these details can no
            longer be edited.
          </p>
        </div>
      ) : isApproved ? (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
          <ShieldAlert
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>
            This listing is approved and live. Significant changes are sent back
            to Pending and require admin reapproval before the updated listing
            goes live again.
          </p>
        </div>
      ) : null}

      {listing.status === "rejected" && listing.rejectionReason ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-relaxed text-red-700"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            <span className="font-semibold">Rejection reason:</span>{" "}
            {listing.rejectionReason}
          </p>
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]"
      >
        <div className="space-y-6">
          <section
            aria-labelledby="edit-listing-basic-heading"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                <Package size={19} aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="edit-listing-basic-heading"
                  className="text-base font-bold text-gray-900"
                >
                  Product Information
                </h2>
                <p className="mt-0.5 text-xs text-gray-500">
                  Update what buyers need to know about this item.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <ListingBasicInformation
                register={register}
                errors={errors}
                disabled={isFormDisabled}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Controller
                  name="categoryId"
                  control={control}
                  render={({ field }) => (
                    <ListingCategorySelect
                      value={field.value}
                      onChange={field.onChange}
                      categories={categories}
                      loading={categoriesLoading}
                      loadError={categoriesError}
                      onRetry={() => setCategoriesReloadKey((key) => key + 1)}
                      error={errors.categoryId?.message}
                      disabled={isFormDisabled}
                    />
                  )}
                />

                <Controller
                  name="condition"
                  control={control}
                  render={({ field }) => (
                    <ListingConditionSelect
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.condition?.message}
                      disabled={isFormDisabled}
                    />
                  )}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <ListingPriceInput
                  registration={register("price")}
                  error={errors.price?.message}
                  disabled={isFormDisabled}
                />

                <ListingLocationInput
                  registration={register("location")}
                  error={errors.location?.message}
                  disabled={isFormDisabled}
                />
              </div>
            </div>
          </section>

          <section
            aria-labelledby="edit-listing-images-heading"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                <ImageIcon size={19} aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="edit-listing-images-heading"
                  className="text-base font-bold text-gray-900"
                >
                  Product Images
                </h2>
                <p className="mt-0.5 text-xs text-gray-500">
                  Keep existing photos, remove ones you no longer want, or add
                  new photos. Maximum {MAX_LISTING_IMAGES} images total
                  {totalImages > 0 ? ` (${totalImages} currently selected)` : ""}.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <ExistingListingImages
                images={existingImages}
                disabled={isFormDisabled}
                onRemove={handleRemoveExistingImage}
              />

              <div className="border-t border-dashed border-gray-200 pt-5">
                <NewListingImageUploader
                  images={newImages}
                  existingCount={existingImages.length}
                  maxImages={MAX_LISTING_IMAGES}
                  disabled={isFormDisabled}
                  error={errors.images?.message}
                  onAddFiles={handleAddFiles}
                  onRemove={handleRemoveNewImage}
                />
              </div>
            </div>
          </section>

          {serverError ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
            >
              <AlertCircle
                size={17}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{serverError}</span>
            </div>
          ) : null}

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            {isEditLocked ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-gray-500">
                  This listing is locked to protect confirmed or paid orders.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-xl border-gray-200 text-gray-700 hover:border-leaf hover:text-leaf"
                >
                  <Link href="/dashboard/seller/listings">
                    <ArrowLeft size={15} aria-hidden="true" />
                    Back to My Listings
                  </Link>
                </Button>
              </div>
            ) : (
              <ListingUpdateActions
                isSubmitting={isSubmitting}
                isUploading={uploadingImages}
                uploadProgress={uploadProgress}
                onCancel={handleCancel}
              />
            )}
          </div>
        </div>

        <ListingPreview
          title={title}
          description={description}
          price={price}
          condition={condition}
          location={location}
          categoryLabel={selectedCategoryLabel}
          imagePreviewUrl={previewImageUrl}
          statusLabel={previewStatusLabel}
          reviewNote={previewReviewNote}
        />
      </form>
    </div>
  );
}
