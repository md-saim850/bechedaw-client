import { z } from "zod";

const PHONE_PATTERN = /^[0-9+\-\s().]+$/;

const profileAddressSchema = z.object({
  division: z
    .string()
    .trim()
    .max(60, "Division must be 60 characters or fewer"),
  district: z
    .string()
    .trim()
    .max(60, "District must be 60 characters or fewer"),
  area: z
    .string()
    .trim()
    .max(100, "Area / City must be 100 characters or fewer"),
  fullAddress: z
    .string()
    .trim()
    .max(300, "Full address must be 300 characters or fewer"),
});

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be 100 characters or fewer"),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer")
    .refine(
      (value) =>
        value === "" || (value.length >= 6 && PHONE_PATTERN.test(value)),
      "Enter a valid phone number",
    ),
  address: profileAddressSchema,
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
