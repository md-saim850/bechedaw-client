import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import type { auth } from "@/lib/auth";

function getAuthBaseURL() {
  const configured = process.env.NEXT_PUBLIC_AUTH_URL?.trim();
  const resolved =
    configured ||
    (typeof window !== "undefined"
      ? window.location.origin
      : "http://localhost:3000");

  try {
    const url = new URL(resolved);
    url.pathname = url.pathname.replace(/\/(api\/auth|api)\/?$/i, "");
    url.search = "";
    url.hash = "";
    return url.toString().replace(/\/$/, "");
  } catch {
    throw new Error("NEXT_PUBLIC_AUTH_URL must be a valid frontend origin");
  }
}

export const authClient = createAuthClient({
  baseURL: getAuthBaseURL(),
  plugins: [jwtClient(), inferAdditionalFields<typeof auth>()],
});

export const { signIn, signUp, signOut, useSession } = authClient;
