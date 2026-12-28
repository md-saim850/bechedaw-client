import { z } from "zod";

const BD_MOBILE_NUMBER_PATTERN = /^(?:\+8801|8801|01)[3-9]\d{8}$/;

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),

    email: z.string().email("Enter a valid email address"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[A-Z]/, "At least one uppercase letter required")
      .regex(/[a-z]/, "At least one lowercase letter required"),

    image: z.string().optional().or(z.literal("")),

    phone: z.string().trim().optional(),

    role: z.enum(["user", "seller"]),
  })
  .superRefine((values, ctx) => {
    if (values.role !== "seller") return;

    if (!values.phone) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Phone number is required for seller accounts",
      });
      return;
    }

    if (!BD_MOBILE_NUMBER_PATTERN.test(values.phone)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Enter a valid Bangladeshi mobile number",
      });
    }
  });

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
