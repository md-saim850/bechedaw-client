"use client";
import { authClient } from "@/lib/auth-client";

export async function getClientToken() {
  const sessionResult = await authClient.getSession();
  if (!sessionResult.data?.user) return undefined;

  const tokenResult = await authClient.token();
  if (tokenResult.error) {
    throw new Error(tokenResult.error.message || "Unable to retrieve auth token");
  }
  return tokenResult.data?.token;
}
