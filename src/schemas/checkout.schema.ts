import { z } from "zod";

export const checkoutFormSchema = z.object({
  shippingAddress: z
    .string()
    .trim()
    .min(5, "Shipping address must be at least 5 characters")
    .max(500, "Shipping address must be 500 characters or fewer"),
});

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
