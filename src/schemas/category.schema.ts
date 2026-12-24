import { z } from "zod";

export function isHttpImageUrl(value: string): boolean {
  if (!/^https?:\/\//i.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export const categoryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Category name is required")
    .max(100, "Category name must be 100 characters or fewer"),
  description: z
    .string()
    .trim()
    .max(1000, "Description must be 1000 characters or fewer"),
  image: z
    .string()
    .trim()
    .max(1000, "Image URL must be 1000 characters or fewer")
    .refine(
      (value) => value === "" || isHttpImageUrl(value),
      "Enter a valid image URL starting with http:// or https://",
    ),
  isActive: z.boolean(),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
