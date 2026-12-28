import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { db, client } from "@/lib/db";
export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL?.trim().replace(/\/+$/, ""),
  trustedOrigins: [
    process.env.CLIENT_URL || "http://localhost:3000",
    ...(process.env.CLIENT_ORIGINS || "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  ],
  emailAndPassword: { enabled: true, minPasswordLength: 8, autoSignIn: false },
  plugins: [jwt()],
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: true,
      },
      sellerStatus: {
        type: "string",
        required: false,
        defaultValue: "none",
        input: false,
      },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      profileImage: { type: "string", required: false, input: true },
      isBanned: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const requestedRole =
            user.role === "seller" ? "seller" : "user";
          const sellerStatus =
            requestedRole === "seller" ? "pending" : "none";

          return {
            data: {
              ...user,
              role: requestedRole,
              sellerStatus,
              isBanned: false,
            },
          };
        },
      },
    },
  },
});
