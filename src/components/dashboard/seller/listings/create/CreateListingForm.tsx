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
} from "lucide-react";
import { toast } from "sonner";

import { createSellerListing, getListingCategories } from "@/lib/seller-listings";
import { uploadImage } from "@/lib/upload-image";
import {
  MAX_LISTING_IMAGES,
  createListingSchema,
  type CreateListingFormValues,
  type ListingCondition,
} from "@/schemas/create-listing.schema";
import type {
  CreateSellerListingPayload,
  ListingCategoryOption,
} from "../types";
import { ListingBasicInformation } from "./ListingBasicInformation";
import { ListingCategorySelect } from "./ListingCategorySelect";
import { ListingConditionSelect } from "./ListingConditionSelect";
import { ListingFormActions } from "./ListingFormActions";
import { ListingImageUploader } from "./ListingImageUploader";
import { ListingLocationInput } from "./ListingLocationInput";
import { ListingPreview } from "./ListingPreview";
import { ListingPriceInput } from "./ListingPriceInput";
import type { CreateListingImage } from "./types";

const DEFAULT_VALUES: CreateListingFormValues = {
  title: "",
  description: "",
  categoryId: "",
  condition: "",
  price: "",
  location: "",
  images: [],
};

export function CreateListingForm() {
  const router = useRouter();

  const [images, setImages] = useState<CreateListingImage[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [serverError, setServerError] = useState("");

  const [categories, setCategories] = useState<ListingCategoryOption[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [categoriesReloadKey, setCategoriesReloadKey] = useState(0);

  const imagesRef = useRef<CreateListingImage[]>([]);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<CreateListingFormValues>({
    resolver: zodResolver(createListingSchema),
    defaultValues: DEFAULT_VALUES,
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

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => {
        URL.revokeObjectURL(image.previewUrl);
      });
    };
  }, []);

  const imageIdsKey = images.map((image) => image.id).join("|");

  useEffect(() => {
    const ids = imageIdsKey ? imageIdsKey.split("|") : [];
    setValue("images", ids, {
      shouldDirty: ids.length > 0,
      shouldValidate: false,
    });

    if (ids.length > 0) clearErrors("images");
  }, [imageIdsKey, setValue, clearErrors]);

  const updateImage = useCallback(
    (imageId: string, patch: Partial<CreateListingImage>) => {
      setImages((current) =>
        current.map((image) =>
          image.id === imageId ? { ...image, ...patch } : image,
        ),
      );
    },
    [],
  );

  const handleAddFiles = useCallback((files: File[]) => {
    const current = imagesRef.current;
    const remaining = Math.max(0, MAX_LISTING_IMAGES - current.length);
    const accepted = files.slice(0, remaining);
    if (accepted.length === 0) return;

    const timestamp = Date.now();
    const newImages: CreateListingImage[] = accepted.map((file, index) => ({
      id: `${timestamp}-${index}-${Math.random().toString(36).slice(2)}`,
      file,
      previewUrl: URL.createObjectURL(file),
      status: "pending",
      progress: 0,
    }));

    imagesRef.current = [...current, ...newImages];
    setImages(imagesRef.current);
  }, []);

  const handleRemoveImage = useCallback((imageId: string) => {
    const target = imagesRef.current.find((image) => image.id === imageId);
    if (target) URL.revokeObjectURL(target.previewUrl);

    const nextImages = imagesRef.current.filter((image) => image.id !== imageId);
    imagesRef.current = nextImages;
    setImages(nextImages);
  }, []);

  const uploadProgress = useMemo(() => {
    if (images.length === 0) return 0;
    const total = images.reduce((sum, image) => {
      if (image.status === "uploaded") return sum + 100;
      if (image.status === "uploading") return sum + image.progress;
      return sum;
    }, 0);
    return Math.round(total / images.length);
  }, [images]);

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

  const hasDraft = isDirty || images.length > 0;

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
      (hasDraft || imagesRef.current.length > 0) &&
      !window.confirm(
        "Discard this listing draft? Any entered details will be lost.",
      )
    ) {
      return;
    }

    router.push("/dashboard/seller/listings");
  }, [hasDraft, isBusy, router]);

  const onSubmit = async (values: CreateListingFormValues) => {
    setServerError("");

    const currentImages = imagesRef.current;
    if (currentImages.length === 0) {
      setError("images", {
        type: "manual",
        message: "At least one product image is required",
      });
      toast.error("Please add at least one product image.");
      return;
    }

    setUploadingImages(true);

    try {
      const imageUrls: string[] = [];

      for (const image of currentImages) {
        if (image.status === "uploaded" && image.url) {
          imageUrls.push(image.url);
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
          imageUrls.push(url);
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

      const payload: CreateSellerListingPayload = {
        title: values.title.trim(),
        description: values.description.trim(),
        categoryId: values.categoryId,
        condition: values.condition as ListingCondition,
        price: Number(values.price),
        location: values.location.trim(),
        images: imageUrls,
      };

      await createSellerListing(payload);

      toast.success("Listing submitted for review", {
        description:
          "Your listing is Pending until an admin approves it for the marketplace.",
      });
      router.push("/dashboard/seller/listings");
      router.refresh();
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to create listing.";
      setServerError(message);
      toast.error(message);
    } finally {
      setUploadingImages(false);
    }
  };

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
        <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">
          Create a New Listing
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-gray-500">
          Add clear product details and photos so buyers can find your item.
          New listings are submitted for review before going live.
        </p>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]"
      >
        <div className="space-y-6">
          <section
            aria-labelledby="listing-basic-heading"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                <Package size={19} aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="listing-basic-heading"
                  className="text-base font-bold text-gray-900"
                >
                  Product Information
                </h2>
                <p className="mt-0.5 text-xs text-gray-500">
                  Tell buyers what you are selling and where it is located.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <ListingBasicInformation
                register={register}
                errors={errors}
                disabled={isBusy}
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
                      disabled={isBusy}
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
                      disabled={isBusy}
                    />
                  )}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <ListingPriceInput
                  registration={register("price")}
                  error={errors.price?.message}
                  disabled={isBusy}
                />

                <ListingLocationInput
                  registration={register("location")}
                  error={errors.location?.message}
                  disabled={isBusy}
                />
              </div>
            </div>
          </section>

          <section
            aria-labelledby="listing-images-heading"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-leaf">
                <ImageIcon size={19} aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="listing-images-heading"
                  className="text-base font-bold text-gray-900"
                >
                  Product Images
                </h2>
                <p className="mt-0.5 text-xs text-gray-500">
                  Add up to {MAX_LISTING_IMAGES} photos. The first image will be
                  used as the cover photo.
                </p>
              </div>
            </div>

            <ListingImageUploader
              images={images}
              maxImages={MAX_LISTING_IMAGES}
              disabled={isBusy}
              error={errors.images?.message}
              onAddFiles={handleAddFiles}
              onRemove={handleRemoveImage}
            />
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
            <ListingFormActions
              isSubmitting={isSubmitting}
              isUploading={uploadingImages}
              uploadProgress={uploadProgress}
              onCancel={handleCancel}
            />
          </div>
        </div>

        <ListingPreview
          title={title}
          description={description}
          price={price}
          condition={condition}
          location={location}
          categoryLabel={selectedCategoryLabel}
          imagePreviewUrl={images[0]?.previewUrl ?? null}
        />
      </form>
    </div>
  );
}
