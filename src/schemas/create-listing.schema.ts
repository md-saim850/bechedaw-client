import { z } from "zod";

export const LISTING_CONDITIONS = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like New" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
] as const;

export type ListingCondition = (typeof LISTING_CONDITIONS)[number]["value"];

export const LISTING_CONDITION_VALUES: readonly ListingCondition[] =
  LISTING_CONDITIONS.map((condition) => condition.value);

export const MAX_LISTING_IMAGES = 6;
export const MAX_LISTING_IMAGE_SIZE = 5 * 1024 * 1024;
export const ALLOWED_LISTING_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
] as const;

export const createListingSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Product title is required")
    .max(120, "Product title must be 120 characters or fewer"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(5000, "Description must be 5000 characters or fewer"),
  categoryId: z.string().trim().min(1, "Category is required"),
  condition: z
    .string()
    .refine(
      (value) =>
        LISTING_CONDITION_VALUES.includes(value as ListingCondition),
      "Condition is required",
    ),
  price: z
    .string()
    .trim()
    .min(1, "Price is required")
    .refine((value) => {
      const amount = Number(value);
      return Number.isFinite(amount) && amount > 0;
    }, "Price must be greater than zero"),
  location: z
    .string()
    .trim()
    .min(1, "Location is required")
    .max(200, "Location must be 200 characters or fewer"),
  images: z
    .array(z.string())
    .min(1, "At least one product image is required")
    .max(
      MAX_LISTING_IMAGES,
      `You can upload up to ${MAX_LISTING_IMAGES} images`,
    ),
});

export type CreateListingFormValues = z.infer<typeof createListingSchema>;
