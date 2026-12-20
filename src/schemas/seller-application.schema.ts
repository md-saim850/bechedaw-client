import { z } from "zod";

export const sellerApplicationSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(120, "Business name must be 120 characters or fewer"),
  description: z
    .string()
    .trim()
    .min(10, "Business description must be at least 10 characters")
    .max(2000, "Business description must be 2000 characters or fewer"),
  address: z
    .string()
    .trim()
    .min(5, "Business address must be at least 5 characters")
    .max(500, "Business address must be 500 characters or fewer"),
  phone: z
    .string()
    .trim()
    .min(6, "Contact phone must be at least 6 characters")
    .max(30, "Contact phone must be 30 characters or fewer")
    .regex(/^[0-9+\-\s().]+$/, "Enter a valid contact phone number"),
});

export type SellerApplicationFormValues = z.infer<
  typeof sellerApplicationSchema
>;
